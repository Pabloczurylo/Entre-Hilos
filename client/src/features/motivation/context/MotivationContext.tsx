import { useCallback, useMemo, useState } from 'react';
import {
  MOTIVATIONAL_PHRASES,
  MotivationalPhrase,
  getTimeGreeting,
} from '../data/phrases';
import { MotivationContext } from '../hooks/useMotivation';

const SESSION_PHRASE_KEY = 'eh_session_phrase_id';
const SESSION_MODAL_SEEN_KEY = 'eh_welcome_modal_seen';
const RECENT_PHRASES_KEY = 'eh_recent_phrase_ids';
const MAX_RECENT_HISTORY = 12;

function safeGetStorage(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

function getRecentIds(): string[] {
  const raw = safeGetStorage(localStorage, RECENT_PHRASES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function recordRecentId(id: string): void {
  const recent = getRecentIds().filter((item) => item !== id);
  recent.unshift(id);
  safeSetStorage(
    localStorage,
    RECENT_PHRASES_KEY,
    JSON.stringify(recent.slice(0, MAX_RECENT_HISTORY))
  );
}

function pickNextPhrase(excludeId?: string): MotivationalPhrase {
  const recent = getRecentIds();
  const excludedSet = new Set<string>(recent);
  if (excludeId) excludedSet.add(excludeId);

  // Prefer phrases not shown recently so Guada sees plenty of variety
  let candidates = MOTIVATIONAL_PHRASES.filter((p) => !excludedSet.has(p.id));

  if (candidates.length === 0) {
    candidates = MOTIVATIONAL_PHRASES.filter((p) => p.id !== excludeId);
  }
  if (candidates.length === 0) {
    candidates = MOTIVATIONAL_PHRASES;
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  recordRecentId(chosen.id);
  safeSetStorage(sessionStorage, SESSION_PHRASE_KEY, chosen.id);
  return chosen;
}

function resolveInitialPhrase(): MotivationalPhrase {
  const savedSessionId = safeGetStorage(sessionStorage, SESSION_PHRASE_KEY);
  if (savedSessionId) {
    const existing = MOTIVATIONAL_PHRASES.find((p) => p.id === savedSessionId);
    if (existing) return existing;
  }
  return pickNextPhrase();
}

export function MotivationProvider({ children }: { children: React.ReactNode }) {
  const [phrase, setPhrase] = useState<MotivationalPhrase>(() => resolveInitialPhrase());
  const [isModalOpen, setIsModalOpen] = useState<boolean>(
    () => safeGetStorage(sessionStorage, SESSION_MODAL_SEEN_KEY) !== 'true'
  );

  const greeting = useMemo(() => getTimeGreeting(), []);

  const nextPhrase = useCallback(() => {
    setPhrase((current) => pickNextPhrase(current.id));
  }, []);

  const closeModal = useCallback(() => {
    safeSetStorage(sessionStorage, SESSION_MODAL_SEEN_KEY, 'true');
    setIsModalOpen(false);
  }, []);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const value = useMemo(
    () => ({
      phrase,
      greeting,
      isModalOpen,
      nextPhrase,
      closeModal,
      openModal,
    }),
    [phrase, greeting, isModalOpen, nextPhrase, closeModal, openModal]
  );

  return (
    <MotivationContext.Provider value={value}>
      {children}
    </MotivationContext.Provider>
  );
}
