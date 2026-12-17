import { useState } from 'react';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';
import { CATEGORY_META } from '../data/phrases';
import { useMotivation } from '../hooks/useMotivation';

export function DailyPhraseBanner() {
  const { phrase, greeting, nextPhrase } = useMotivation();
  const [isSpinning, setIsSpinning] = useState(false);

  const category = CATEGORY_META[phrase.category];

  const handleNextPhrase = () => {
    setIsSpinning(true);
    nextPhrase();
    window.setTimeout(() => setIsSpinning(false), 350);
  };

  return (
    <section
      aria-label="Frase motivacional del día"
      className="relative overflow-hidden rounded-2xl border border-[#eedddb]/80 bg-gradient-to-r from-[#fdf2f3] via-white to-[#f2f7ee] px-5 py-4 sm:px-6 sm:py-5 mb-7 shadow-card"
    >
      {/* Subtle decorative pastel accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-peony/25 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-12 w-28 h-28 rounded-full bg-secondary-container/25 blur-2xl"
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-peony/70 border border-[#eedddb]/70 flex items-center justify-center flex-shrink-0 shadow-xs">
            <Heart
              size={19}
              className="text-on-primary-container fill-mauve/35"
              strokeWidth={1.85}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-bold text-evergreen tracking-tight">
                {greeting}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${category.badgeClass}`}
              >
                <Sparkles size={10} />
                {category.label}
              </span>
            </div>

            <p
              key={phrase.id}
              className="text-sm sm:text-[15px] font-medium text-evergreen/95 leading-relaxed animate-phrase-in"
            >
              “{phrase.text}”
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleNextPhrase}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-evergreen bg-white/90 hover:bg-peony/40 border border-[#eedddb] transition-all duration-200 flex-shrink-0 self-start sm:self-center shadow-xs active:scale-95"
          title="Ver otra frase"
        >
          <RefreshCw
            size={13}
            className={isSpinning ? 'animate-spin text-mauve' : 'text-mauve'}
          />
          <span>Otra frase</span>
        </button>
      </div>
    </section>
  );
}
