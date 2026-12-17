import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_AVATAR_CONFIG,
  DEFAULT_AVATAR_STATE,
  generateRandomAvatar,
} from '../data/options';
import { AvatarContext, AvatarSyncStatus } from '../hooks/useAvatar';
import { avatarApi } from '../services/avatarApi';
import { AvatarConfig, AvatarProfile, AvatarState } from '../types';

const LOCAL_STORAGE_KEY = 'eh_hilito_avatar_state_v1';

function readLocalState(): AvatarState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_AVATAR_STATE;
    const parsed = JSON.parse(raw) as Partial<AvatarState>;
    return {
      avatar: { ...DEFAULT_AVATAR_CONFIG, ...(parsed.avatar || {}) },
      profile: { ...DEFAULT_AVATAR_STATE.profile, ...(parsed.profile || {}) },
      wardrobe: Array.isArray(parsed.wardrobe) ? parsed.wardrobe : [],
    };
  } catch {
    return DEFAULT_AVATAR_STATE;
  }
}

function writeLocalState(state: AvatarState): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode issues
  }
}

export function AvatarProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AvatarState>(() => readLocalState());
  const [syncStatus, setSyncStatus] = useState<AvatarSyncStatus>('idle');

  const dirtyRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);
  const latestStateRef = useRef<AvatarState>(state);

  useEffect(() => {
    latestStateRef.current = state;
  }, [state]);

  // Initial sync from backend (if server has saved state and user hasn't edited yet)
  useEffect(() => {
    let active = true;

    avatarApi
      .getState()
      .then((remote) => {
        if (!active || dirtyRef.current || !remote) return;
        const merged: AvatarState = {
          avatar: { ...DEFAULT_AVATAR_CONFIG, ...(remote.avatar || {}) },
          profile: { ...DEFAULT_AVATAR_STATE.profile, ...(remote.profile || {}) },
          wardrobe: Array.isArray(remote.wardrobe) ? remote.wardrobe : [],
        };
        setState(merged);
        writeLocalState(merged);
      })
      .catch(() => {
        // Gracefully stay on local state if backend is unreachable
      });

    return () => {
      active = false;
    };
  }, []);

  const persistRemote = useCallback(async (targetState: AvatarState) => {
    setSyncStatus('saving');
    try {
      const sanitized: AvatarState = {
        ...targetState,
        profile: {
          displayName: targetState.profile.displayName.trim() || 'Guada',
          status: targetState.profile.status.trim(),
        },
      };
      await avatarApi.saveState(sanitized);
      setSyncStatus('saved');
    } catch {
      setSyncStatus('offline');
    }
  }, []);

  const commitState = useCallback(
    (updater: (prev: AvatarState) => AvatarState) => {
      dirtyRef.current = true;
      setState((prev) => {
        const next = updater(prev);
        writeLocalState(next);

        if (saveTimerRef.current) {
          window.clearTimeout(saveTimerRef.current);
        }
        setSyncStatus('saving');
        saveTimerRef.current = window.setTimeout(() => {
          void persistRemote(next);
        }, 650);

        return next;
      });
    },
    [persistRemote]
  );

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const updateAvatar = useCallback(
    (patch: Partial<AvatarConfig>) => {
      commitState((prev) => ({
        ...prev,
        avatar: { ...prev.avatar, ...patch },
      }));
    },
    [commitState]
  );

  const setFullAvatar = useCallback(
    (next: AvatarConfig) => {
      commitState((prev) => ({
        ...prev,
        avatar: { ...next },
      }));
    },
    [commitState]
  );

  const updateProfile = useCallback(
    (patch: Partial<AvatarProfile>) => {
      commitState((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
    },
    [commitState]
  );

  const randomizeAvatar = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      avatar: generateRandomAvatar(),
    }));
  }, [commitState]);

  const resetAvatar = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      avatar: { ...DEFAULT_AVATAR_CONFIG },
    }));
  }, [commitState]);

  const saveToWardrobe = useCallback(
    (rawName: string): boolean => {
      const name = rawName.trim();
      if (!name) return false;
      if (latestStateRef.current.wardrobe.length >= 8) return false;

      const id = `look-${Date.now()}`;
      commitState((prev) => ({
        ...prev,
        wardrobe: [
          {
            id,
            name: name.slice(0, 40),
            avatar: { ...prev.avatar },
          },
          ...prev.wardrobe,
        ].slice(0, 8),
      }));
      return true;
    },
    [commitState]
  );

  const deleteFromWardrobe = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        wardrobe: prev.wardrobe.filter((item) => item.id !== id),
      }));
    },
    [commitState]
  );

  const applyWardrobeOutfit = useCallback(
    (id: string) => {
      const found = latestStateRef.current.wardrobe.find((item) => item.id === id);
      if (!found) return;
      commitState((prev) => ({
        ...prev,
        avatar: { ...found.avatar },
      }));
    },
    [commitState]
  );

  const saveNow = useCallback(async () => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    await persistRemote(latestStateRef.current);
  }, [persistRemote]);

  const value = useMemo(
    () => ({
      state,
      avatar: state.avatar,
      profile: state.profile,
      syncStatus,
      updateAvatar,
      setFullAvatar,
      updateProfile,
      randomizeAvatar,
      resetAvatar,
      saveToWardrobe,
      deleteFromWardrobe,
      applyWardrobeOutfit,
      saveNow,
    }),
    [
      state,
      syncStatus,
      updateAvatar,
      setFullAvatar,
      updateProfile,
      randomizeAvatar,
      resetAvatar,
      saveToWardrobe,
      deleteFromWardrobe,
      applyWardrobeOutfit,
      saveNow,
    ]
  );

  return (
    <AvatarContext.Provider value={value}>{children}</AvatarContext.Provider>
  );
}
