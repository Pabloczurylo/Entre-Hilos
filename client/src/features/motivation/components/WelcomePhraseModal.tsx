import { useEffect, useState } from 'react';
import { RefreshCw, Sparkles, X } from 'lucide-react';
import { CATEGORY_META, getTimeGreeting } from '../data/phrases';
import { useMotivation } from '../hooks/useMotivation';
import { useAvatar } from '../../avatar/hooks/useAvatar';
import { HilitoAvatar } from '../../avatar/components/HilitoAvatar';

export function WelcomePhraseModal() {
  const { phrase, isModalOpen, nextPhrase, closeModal } = useMotivation();
  const { avatar, profile } = useAvatar();
  const [isSpinning, setIsSpinning] = useState(false);

  const greeting = getTimeGreeting(profile.displayName);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, closeModal]);

  if (!isModalOpen) return null;

  const category = CATEGORY_META[phrase.category];

  const handleNextPhrase = () => {
    setIsSpinning(true);
    nextPhrase();
    window.setTimeout(() => setIsSpinning(false), 350);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-evergreen/25 backdrop-blur-[3px] animate-backdrop-in"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-phrase-title"
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl border border-[#eedddb] shadow-[0_24px_60px_-12px_rgba(52,76,61,0.18)] overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top warm pastel header */}
        <div className="relative bg-gradient-to-br from-peony/65 via-[#fdf0f1] to-secondary-container/35 px-6 pt-7 pb-5 text-center border-b border-[#eedddb]/50">
          <button
            type="button"
            onClick={closeModal}
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:text-evergreen hover:bg-white/70 transition-colors"
            aria-label="Cerrar saludo"
          >
            <X size={16} />
          </button>

          <div className="w-24 h-24 rounded-full bg-white/90 border border-[#eedddb]/80 shadow-sm flex items-center justify-center mx-auto mb-2.5 overflow-hidden animate-hilito-float">
            <HilitoAvatar config={avatar} size={92} />
          </div>

          <h2
            id="welcome-phrase-title"
            className="text-xl sm:text-2xl font-bold text-evergreen tracking-tight"
          >
            {greeting}
          </h2>
          <p className="text-xs font-medium text-text-muted mt-1">
            Un mensajito para arrancar tu día en Entre Hilos
          </p>
        </div>

        {/* Phrase content */}
        <div className="px-6 sm:px-8 py-6 text-center">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide mb-4 ${category.badgeClass}`}
          >
            <Sparkles size={11} />
            <span>{category.label}</span>
          </div>

          <p
            key={phrase.id}
            className="text-base sm:text-[17px] font-medium text-evergreen leading-relaxed animate-phrase-in"
          >
            “{phrase.text}”
          </p>
        </div>

        {/* Actions */}
        <div className="px-6 sm:px-8 pb-7 pt-1 flex flex-col-reverse sm:flex-row items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleNextPhrase}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-evergreen bg-surface-container-low hover:bg-peony/40 border border-[#eedddb] transition-all duration-200 active:scale-95"
          >
            <RefreshCw
              size={14}
              className={isSpinning ? 'animate-spin text-mauve' : 'text-mauve'}
            />
            Otra frase
          </button>

          <button
            type="button"
            onClick={closeModal}
            className="btn-primary w-full sm:w-auto justify-center py-2.5 px-6 text-xs"
          >
            <Sparkles size={14} />
            ¡Empezar!
          </button>
        </div>
      </div>
    </div>
  );
}
