import { useState } from 'react';
import { cn } from '../../../lib/utils';
import { MemoryGame } from './MemoryGame';
import { RpsCrochetGame } from './RpsCrochetGame';
import { SimonYarnGame } from './SimonYarnGame';
import { TicTacToeGame } from './TicTacToeGame';

type MiniGameId = 'tateti' | 'memotest' | 'simon' | 'duelo';

const MINI_GAMES: Array<{
  id: MiniGameId;
  emoji: string;
  title: string;
  subtitle: string;
}> = [
  { id: 'tateti', emoji: '⭕', title: 'Ta-Te-Ti', subtitle: 'Vs. Hilito' },
  { id: 'memotest', emoji: '🃏', title: 'Memotest', subtitle: '6 pares' },
  { id: 'simon', emoji: '🧶', title: 'Simón Ovillos', subtitle: 'Secuencia' },
  { id: 'duelo', emoji: '✂️', title: 'Duelo Crochet', subtitle: 'Mejor de 3' },
];

export function HilitoGamesHub({
  displayName,
  onHilitoReact,
}: {
  displayName: string;
  onHilitoReact: (msg: string) => void;
}) {
  const [activeGame, setActiveGame] = useState<MiniGameId>('tateti');

  return (
    <div className="flex flex-col gap-5">
      {/* Mini-game selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {MINI_GAMES.map((game) => {
          const isSelected = activeGame === game.id;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => setActiveGame(game.id)}
              className={cn(
                'flex items-center gap-2.5 p-2.5 rounded-2xl border text-left transition-all duration-200 active:scale-95',
                isSelected
                  ? 'bg-peony/40 border-mauve shadow-xs'
                  : 'bg-surface-container-low/75 hover:bg-white border-[#eedddb]/75 hover:border-mauve/50'
              )}
            >
              <span className="w-9 h-9 rounded-xl bg-white/90 border border-[#eedddb]/70 flex items-center justify-center text-lg flex-shrink-0">
                {game.emoji}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-bold text-evergreen truncate">{game.title}</p>
                <p className="text-[10px] text-text-muted truncate mt-0.5">{game.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Game Surface */}
      <div className="rounded-2xl bg-surface/75 border border-[#eedddb]/70 p-4 sm:p-5">
        {activeGame === 'tateti' && (
          <TicTacToeGame displayName={displayName} onHilitoReact={onHilitoReact} />
        )}
        {activeGame === 'memotest' && <MemoryGame onHilitoReact={onHilitoReact} />}
        {activeGame === 'simon' && <SimonYarnGame onHilitoReact={onHilitoReact} />}
        {activeGame === 'duelo' && (
          <RpsCrochetGame displayName={displayName} onHilitoReact={onHilitoReact} />
        )}
      </div>
    </div>
  );
}
