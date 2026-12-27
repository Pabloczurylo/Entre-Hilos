import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface MemoryCard {
  uid: string;
  pairId: string;
  emoji: string;
  label: string;
  tint: string;
}

const BEST_MOVES_KEY = 'eh_game_memory_best_v1';

const CARD_PAIRS: Array<{ pairId: string; emoji: string; label: string; tint: string }> = [
  { pairId: 'ovillo', emoji: '🧶', label: 'Ovillo', tint: 'bg-[#fdf2f3]' },
  { pairId: 'oveja', emoji: '🐑', label: 'Hilito', tint: 'bg-[#f4f7f2]' },
  { pairId: 'flor', emoji: '🌷', label: 'Flor', tint: 'bg-[#fcf3f7]' },
  { pairId: 'oso', emoji: '🧸', label: 'Osito', tint: 'bg-[#fbf5ee]' },
  { pairId: 'cafe', emoji: '☕', label: 'Cafecito', tint: 'bg-[#f6f3ef]' },
  { pairId: 'mono', emoji: '🎀', label: 'Moñito', tint: 'bg-[#f5f1fa]' },
];

function createShuffledDeck(): MemoryCard[] {
  const doubled: MemoryCard[] = CARD_PAIRS.flatMap((pair) => [
    { ...pair, uid: `${pair.pairId}-a` },
    { ...pair, uid: `${pair.pairId}-b` },
  ]);

  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

function readBestMoves(): number | null {
  try {
    const raw = localStorage.getItem(BEST_MOVES_KEY);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

function writeBestMoves(moves: number): void {
  try {
    localStorage.setItem(BEST_MOVES_KEY, String(moves));
  } catch {
    // ignore storage errors
  }
}

export function MemoryGame({
  onHilitoReact,
}: {
  onHilitoReact: (msg: string) => void;
}) {
  const [cards, setCards] = useState<MemoryCard[]>(() => createShuffledDeck());
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [bestMoves, setBestMoves] = useState<number | null>(() => readBestMoves());

  const mismatchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current) window.clearTimeout(mismatchTimerRef.current);
    };
  }, []);

  const isCompleted = matchedPairIds.length === CARD_PAIRS.length;

  const handleCardClick = (card: MemoryCard) => {
    if (isLocked || isCompleted) return;
    if (flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      const firstCard = cards.find((c) => c.uid === nextFlipped[0]);
      if (firstCard && firstCard.pairId === card.pairId) {
        const nextMatched = [...matchedPairIds, card.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);

        if (nextMatched.length === CARD_PAIRS.length) {
          const isNewBest = bestMoves === null || nextMoves < bestMoves;
          if (isNewBest) {
            setBestMoves(nextMoves);
            writeBestMoves(nextMoves);
            onHilitoReact(`¡Nuevo récord de ${nextMoves} movimientos! 🏆✨`);
          } else {
            onHilitoReact(`¡Completado en ${nextMoves} movimientos! Qué memoria 🧠💕`);
          }
        } else {
          onHilitoReact(`¡Par de ${card.label.toLowerCase()} encontrado! ✨`);
        }
      } else {
        setIsLocked(true);
        mismatchTimerRef.current = window.setTimeout(() => {
          setFlippedUids([]);
          setIsLocked(false);
        }, 650);
      }
    }
  };

  const resetGame = () => {
    if (mismatchTimerRef.current) window.clearTimeout(mismatchTimerRef.current);
    setIsLocked(false);
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setCards(createShuffledDeck());
    onHilitoReact('¡Cartas mezcladas! A encontrar los pares 🧶');
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header & stats */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-evergreen">Memotest de Taller</h3>
          <p className="text-xs text-text-muted">Encontrá los 6 pares en la menor cantidad de intentos</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-surface-container-low border border-[#eedddb] text-xs font-semibold text-evergreen">
            Intentos: <strong className="font-extrabold">{moves}</strong>
          </span>
          {bestMoves !== null && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container/70 border border-sage/30 text-xs font-semibold text-evergreen">
              <Trophy size={11} className="text-sage" />
              Récord: {bestMoves}
            </span>
          )}
        </div>
      </div>

      {/* Completion banner */}
      {isCompleted && (
        <div className="rounded-2xl bg-secondary-container/60 border border-sage/35 px-4 py-2.5 text-center text-xs font-bold text-evergreen flex items-center justify-center gap-1.5 animate-phrase-in">
          <Sparkles size={14} className="text-sage" />
          ¡Genia! Encontraste todos los pares en {moves} intentos.
        </div>
      )}

      {/* 12-card Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-w-md w-full mx-auto">
        {cards.map((card) => {
          const isMatched = matchedPairIds.includes(card.pairId);
          const isRevealed = isMatched || flippedUids.includes(card.uid);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              disabled={isRevealed || isLocked}
              className={cn(
                'aspect-square rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all duration-200 select-none',
                isMatched && `${card.tint} border-sage/60 shadow-xs`,
                !isMatched && isRevealed && `${card.tint} border-mauve scale-[1.03] shadow-sm`,
                !isRevealed &&
                  'bg-gradient-to-br from-peony/55 to-surface-container-low border-[#eedddb] hover:border-mauve/70 hover:scale-[1.02] cursor-pointer active:scale-95'
              )}
              aria-label={isRevealed ? card.label : 'Carta oculta'}
            >
              {isRevealed ? (
                <>
                  <span className="text-2xl sm:text-3xl animate-speech-pop">{card.emoji}</span>
                  <span className="text-[10px] font-bold text-evergreen/80">{card.label}</span>
                </>
              ) : (
                <span className="text-lg font-bold text-mauve/70">✦</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer progress & restart */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs font-semibold text-text-muted">
          Pares: {matchedPairIds.length} / {CARD_PAIRS.length}
        </span>
        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white hover:bg-peony/35 border border-[#eedddb] text-evergreen transition-all active:scale-95"
        >
          <RotateCcw size={13} className="text-mauve" />
          Mezclar de nuevo
        </button>
      </div>
    </div>
  );
}
