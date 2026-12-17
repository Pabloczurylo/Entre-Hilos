import { createContext, useContext } from 'react';
import { MotivationalPhrase } from '../data/phrases';

export interface MotivationContextValue {
  phrase: MotivationalPhrase;
  greeting: string;
  isModalOpen: boolean;
  nextPhrase: () => void;
  closeModal: () => void;
  openModal: () => void;
}

export const MotivationContext = createContext<MotivationContextValue | null>(null);

export function useMotivation(): MotivationContextValue {
  const ctx = useContext(MotivationContext);
  if (!ctx) {
    throw new Error('useMotivation must be used within a MotivationProvider');
  }
  return ctx;
}
