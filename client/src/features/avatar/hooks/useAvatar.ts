import { createContext, useContext } from 'react';
import { AvatarConfig, AvatarProfile, AvatarState } from '../types';

export type AvatarSyncStatus = 'idle' | 'saving' | 'saved' | 'offline';

export interface AvatarContextValue {
  state: AvatarState;
  avatar: AvatarConfig;
  profile: AvatarProfile;
  syncStatus: AvatarSyncStatus;
  updateAvatar: (patch: Partial<AvatarConfig>) => void;
  setFullAvatar: (next: AvatarConfig) => void;
  updateProfile: (patch: Partial<AvatarProfile>) => void;
  randomizeAvatar: () => void;
  resetAvatar: () => void;
  saveToWardrobe: (name: string) => boolean;
  deleteFromWardrobe: (id: string) => void;
  applyWardrobeOutfit: (id: string) => void;
  saveNow: () => Promise<void>;
}

export const AvatarContext = createContext<AvatarContextValue | null>(null);

export function useAvatar(): AvatarContextValue {
  const ctx = useContext(AvatarContext);
  if (!ctx) {
    throw new Error('useAvatar must be used within an AvatarProvider');
  }
  return ctx;
}
