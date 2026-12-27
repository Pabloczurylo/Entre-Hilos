import { useState } from 'react';
import { RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { cn } from '../../../lib/utils';

type MoveId = 'ovillo' | 'tejido' | 'tijera';
type RoundOutcome = 'win' | 'lose' | 'tie';

interface MoveDef {
  id: MoveId;
  emoji: string;
  label: string;
  classic: string;
  beats: MoveId;
  verb: string;
}

const RPS_WINS_KEY = 'eh_game_rps_wins_v1';

const MOVES: MoveDef[] = [
  {
    id: 'ovillo',
    emoji: '🧶',
    label: 'Ovillo',
    classic: 'Piedra',
    beats: 'tijera',
    verb: 'El Ovillo frena a la Tijera',
  },
  {
    id: 'tejido',
    emoji: '🧣',
    label: 'Tejido',
    classic: 'Papel',
    beats: 'ovillo',
    verb: 'El Tejido envuelve al Ovillo',
  },
  {
    id: 'tijera',
    emoji: '✂️',
    label: 'Tijera',
    classic: 'Tijera',
    beats: 'tejido',
    verb: 'La Tijera corta el Tejido',
  },
];

function readTotalWins(): number {
  try {
    const n = Number(localStorage.getItem(RPS_WINS_KEY));
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

function writeTotalWins(wins: number): void {
  try {
    localStorage.setItem(RPS_WINS_KEY, String(wins));
  } catch {
    // ignore storage errors
  }
}

function pickRandomMove(): MoveDef {
  return MOVES[Math.floor(Math.random() * MOVES.length)];
}

export function RpsCrochetGame({
  displayName,
  onHilitoReact,
}: {
  displayName: string;
  onHilitoReact: (msg: string) => void;
}) {
  const [playerScore, setPlayerScore] = useState(0);
  const [hilitoScore, setHilitoScore] = useState(0);
  const [lastRound, setLastRound] = useState<{
    player: MoveDef;
    hilito: MoveDef;
    outcome: RoundOutcome;
    note: string;
    roundId: number;
  } | null>(null);
  const [totalMatchesWon, setTotalMatchesWon] = useState<number>(() => readTotalWins());

  const matchWinner =
    playerScore >= 2 ? 'player' : hilitoScore >= 2 ? 'hilito' : null;

  const handlePick = (playerMove: MoveDef) => {
    if (matchWinner) return;

    const hilitoMove = pickRandomMove();
    let outcome: RoundOutcome = 'tie';
    let note = '¡Empate! Elegimos lo mismo';

    if (playerMove.beats === hilitoMove.id) {
      outcome = 'win';
      note = `${playerMove.verb} · ¡Punto para vos!`;
    } else if (hilitoMove.beats === playerMove.id) {
      outcome = 'lose';
      note = `${hilitoMove.verb} · Punto para Hilito`;
    }

    const nextPlayerScore = playerScore + (outcome === 'win' ? 1 : 0);
    const nextHilitoScore = hilitoScore + (outcome === 'lose' ? 1 : 0);

    setPlayerScore(nextPlayerScore);
    setHilitoScore(nextHilitoScore);
    setLastRound({
      player: playerMove,
      hilito: hilitoMove,
      outcome,
      note,
      roundId: (lastRound?.roundId ?? 0) + 1,
    });

    if (nextPlayerScore >= 2) {
      const nextWins = totalMatchesWon + 1;
      setTotalMatchesWon(nextWins);
      writeTotalWins(nextWins);
      onHilitoReact(`¡Ganaste el duelo, ${displayName}! Sos invencible 🏆💕`);
    } else if (nextHilitoScore >= 2) {
      onHilitoReact('¡Esta vez me tocó ganar a mí! ¿Otra al mejor de 3? 🐑✨');
    } else if (outcome === 'win') {
      onHilitoReact('¡Uh, me ganaste esta ronda! 😮🧶');
    } else if (outcome === 'lose') {
      onHilitoReact('¡Jaja, punto para Hilito! ✂️');
    } else {
      onHilitoReact('¡Conexión telepática! Sacamos lo mismo 🤭');
    }
  };

  const resetMatch = () => {
    setPlayerScore(0);
    setHilitoScore(0);
    setLastRound(null);
    onHilitoReact('¡Nuevo duelo crochet al mejor de 3! 🧶✂️');
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-evergreen">Duelo Crochet (al mejor de 3)</h3>
          <p className="text-xs text-text-muted">Ovillo vence a Tijera · Tejido envuelve Ovillo · Tijera corta Tejido</p>
        </div>

        {totalMatchesWon > 0 && (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container/70 border border-sage/30 text-xs font-semibold text-evergreen">
            <Trophy size={11} className="text-sage" />
            Duelos ganados: {totalMatchesWon}
          </span>
        )}
      </div>

      {/* Duel Arena */}
      <div className="rounded-3xl bg-gradient-to-br from-[#fdf2f3] via-white to-[#f2f7ee] border border-[#eedddb]/80 p-4 sm:p-5">
        <div className="grid grid-cols-3 items-center gap-2 text-center">
          {/* Player side */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[11px] font-bold text-evergreen uppercase tracking-wider">
              {displayName}
            </span>
            <div
              key={`p-${lastRound?.roundId ?? 0}`}
              className={cn(
                'w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-4xl bg-white shadow-xs',
                lastRound?.outcome === 'win' ? 'border-sage bg-secondary-container/35 animate-speech-pop' : 'border-[#eedddb]'
              )}
            >
              {lastRound ? lastRound.player.emoji : '❔'}
            </div>
            <div className="flex items-center gap-1">
              {[0, 1].map((dot) => (
                <span
                  key={dot}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full border',
                    playerScore > dot ? 'bg-sage border-sage' : 'bg-white border-[#d6c2c2]'
                  )}
                />
              ))}
            </div>
          </div>

          {/* Center VS */}
          <div className="flex flex-col items-center justify-center gap-1">
            <span className="text-xs font-extrabold text-mauve tracking-widest uppercase">VS</span>
            <span className="text-lg font-extrabold text-evergreen">
              {playerScore} – {hilitoScore}
            </span>
          </div>

          {/* Hilito side */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[11px] font-bold text-evergreen uppercase tracking-wider">
              Hilito
            </span>
            <div
              key={`h-${lastRound?.roundId ?? 0}`}
              className={cn(
                'w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-4xl bg-white shadow-xs',
                lastRound?.outcome === 'lose' ? 'border-mauve bg-peony/40 animate-speech-pop' : 'border-[#eedddb]'
              )}
            >
              {lastRound ? lastRound.hilito.emoji : '🐑'}
            </div>
            <div className="flex items-center gap-1">
              {[0, 1].map((dot) => (
                <span
                  key={dot}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full border',
                    hilitoScore > dot ? 'bg-mauve border-mauve' : 'bg-white border-[#d6c2c2]'
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Round feedback */}
        <div className="mt-4 text-center">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border',
              matchWinner === 'player' && 'bg-secondary-container text-evergreen border-sage/40',
              matchWinner === 'hilito' && 'bg-peony text-evergreen border-mauve/40',
              !matchWinner && 'bg-white/90 text-evergreen border-[#eedddb]'
            )}
          >
            {matchWinner === 'player' ? (
              <>
                <Trophy size={13} className="text-sage" /> ¡Ganaste el duelo!
              </>
            ) : matchWinner === 'hilito' ? (
              <>
                <Sparkles size={13} className="text-mauve" /> ¡Ganó Hilito el duelo!
              </>
            ) : lastRound ? (
              lastRound.note
            ) : (
              'Elegí tu jugada abajo para empezar'
            )}
          </span>
        </div>
      </div>

      {/* Choice buttons */}
      {matchWinner ? (
        <div className="flex justify-center pt-1">
          <button type="button" onClick={resetMatch} className="btn-primary py-2.5 px-6 text-xs">
            <RotateCcw size={13} />
            Jugar revancha
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2.5">
          {MOVES.map((move) => (
            <button
              key={move.id}
              type="button"
              onClick={() => handlePick(move)}
              className="group flex flex-col items-center gap-1 p-3 rounded-2xl bg-surface-container-low/80 hover:bg-peony/35 border border-[#eedddb] hover:border-mauve/70 transition-all active:scale-95"
            >
              <span className="text-2xl sm:text-3xl transition-transform group-hover:scale-110">
                {move.emoji}
              </span>
              <span className="text-xs font-bold text-evergreen">{move.label}</span>
              <span className="text-[10px] text-text-muted">({move.classic})</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
