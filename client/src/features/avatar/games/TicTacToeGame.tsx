import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { cn } from '../../../lib/utils';

type CellValue = 'player' | 'hilito' | null;
type Difficulty = 'relajado' | 'desafio';

interface ScoreBoard {
  player: number;
  ties: number;
  hilito: number;
}

const SCORE_STORAGE_KEY = 'eh_game_ttt_score_v1';

const WIN_LINES: ReadonlyArray<[number, number, number]> = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function readScore(): ScoreBoard {
  try {
    const raw = localStorage.getItem(SCORE_STORAGE_KEY);
    if (!raw) return { player: 0, ties: 0, hilito: 0 };
    const parsed = JSON.parse(raw) as Partial<ScoreBoard>;
    return {
      player: Number(parsed.player) || 0,
      ties: Number(parsed.ties) || 0,
      hilito: Number(parsed.hilito) || 0,
    };
  } catch {
    return { player: 0, ties: 0, hilito: 0 };
  }
}

function writeScore(score: ScoreBoard): void {
  try {
    localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(score));
  } catch {
    // ignore storage errors
  }
}

function evaluateBoard(board: CellValue[]): {
  winner: 'player' | 'hilito' | 'tie' | null;
  line: number[] | null;
} {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: 'tie', line: null };
  }
  return { winner: null, line: null };
}

function minimax(board: CellValue[], isMaximizing: boolean, depth: number): number {
  const { winner } = evaluateBoard(board);
  if (winner === 'hilito') return 10 - depth;
  if (winner === 'player') return depth - 10;
  if (winner === 'tie') return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'hilito';
        best = Math.max(best, minimax(board, false, depth + 1));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'player';
        best = Math.min(best, minimax(board, true, depth + 1));
        board[i] = null;
      }
    }
    return best;
  }
}

function chooseHilitoMove(board: CellValue[], difficulty: Difficulty): number {
  const emptyIndices = board
    .map((val, idx) => (val === null ? idx : -1))
    .filter((idx) => idx !== -1);

  if (emptyIndices.length === 0) return -1;

  // In relaxed mode, sometimes make a friendly playful move
  if (difficulty === 'relajado' && Math.random() < 0.42) {
    return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  }

  let bestScore = -Infinity;
  let bestMove = emptyIndices[0];
  const copy = [...board];

  for (const idx of emptyIndices) {
    copy[idx] = 'hilito';
    const score = minimax(copy, false, 0);
    copy[idx] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = idx;
    }
  }
  return bestMove;
}

export function TicTacToeGame({
  displayName,
  onHilitoReact,
}: {
  displayName: string;
  onHilitoReact: (msg: string) => void;
}) {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [difficulty, setDifficulty] = useState<Difficulty>('relajado');
  const [isHilitoThinking, setIsHilitoThinking] = useState(false);
  const [score, setScore] = useState<ScoreBoard>(() => readScore());

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const { winner, line } = evaluateBoard(board);

  const recordResult = (result: 'player' | 'hilito' | 'tie') => {
    setScore((prev) => {
      const next: ScoreBoard = {
        player: prev.player + (result === 'player' ? 1 : 0),
        ties: prev.ties + (result === 'tie' ? 1 : 0),
        hilito: prev.hilito + (result === 'hilito' ? 1 : 0),
      };
      writeScore(next);
      return next;
    });
  };

  const handleCellClick = (index: number) => {
    if (board[index] !== null || winner !== null || isHilitoThinking) return;

    const afterPlayer = [...board];
    afterPlayer[index] = 'player';
    setBoard(afterPlayer);

    const playerCheck = evaluateBoard(afterPlayer);
    if (playerCheck.winner === 'player') {
      recordResult('player');
      onHilitoReact(`¡Me ganaste, ${displayName}! Qué genia 🎉`);
      return;
    }
    if (playerCheck.winner === 'tie') {
      recordResult('tie');
      onHilitoReact('¡Empate súper parejo! ¿Revancha? 🤝');
      return;
    }

    setIsHilitoThinking(true);
    timerRef.current = window.setTimeout(() => {
      const aiIdx = chooseHilitoMove(afterPlayer, difficulty);
      if (aiIdx !== -1) {
        const afterHilito = [...afterPlayer];
        afterHilito[aiIdx] = 'hilito';
        setBoard(afterHilito);

        const aiCheck = evaluateBoard(afterHilito);
        if (aiCheck.winner === 'hilito') {
          recordResult('hilito');
          onHilitoReact('¡Gané esta vuelta! Pero te dejo la revancha 🐑✨');
        } else if (aiCheck.winner === 'tie') {
          recordResult('tie');
          onHilitoReact('¡Empatamos! Pensamos igualito 💕');
        }
      }
      setIsHilitoThinking(false);
    }, 380);
  };

  const resetBoard = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setIsHilitoThinking(false);
    setBoard(Array(9).fill(null));
    onHilitoReact('¡Nueva partida de Ta-Te-Ti! Empezás vos 🧶');
  };

  const handleChangeDifficulty = (nextDiff: Difficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setDifficulty(nextDiff);
    setIsHilitoThinking(false);
    setBoard(Array(9).fill(null));
    onHilitoReact(
      nextDiff === 'desafio'
        ? '¡Modo desafío activado! A ver si me ganás 😎'
        : '¡Modo relajado! A disfrutar tranqui ☕'
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top controls & Difficulty */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-evergreen">Ta-Te-Ti contra Hilito</h3>
          <p className="text-xs text-text-muted">
            Vos jugás con <span className="font-semibold text-evergreen">🧶</span> y Hilito con{' '}
            <span className="font-semibold text-evergreen">🐑</span>
          </p>
        </div>

        <div className="inline-flex rounded-full bg-surface-container-low p-1 border border-[#eedddb]">
          {(['relajado', 'desafio'] as Difficulty[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => handleChangeDifficulty(mode)}
              className={cn(
                'px-3 py-1 rounded-full text-[11px] font-semibold transition-all',
                difficulty === mode
                  ? 'bg-white text-evergreen shadow-xs'
                  : 'text-text-muted hover:text-evergreen'
              )}
            >
              {mode === 'relajado' ? 'Relajado' : 'Desafío'}
            </button>
          ))}
        </div>
      </div>

      {/* Scoreboard */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl bg-secondary-container/45 border border-sage/25 px-3 py-2 text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            {displayName} 🧶
          </p>
          <p className="text-lg font-extrabold text-evergreen">{score.player}</p>
        </div>
        <div className="rounded-2xl bg-surface-container-low border border-[#eedddb]/70 px-3 py-2 text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Empates</p>
          <p className="text-lg font-extrabold text-evergreen">{score.ties}</p>
        </div>
        <div className="rounded-2xl bg-peony/40 border border-mauve/30 px-3 py-2 text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Hilito 🐑</p>
          <p className="text-lg font-extrabold text-evergreen">{score.hilito}</p>
        </div>
      </div>

      {/* Status Banner */}
      <div className="flex items-center justify-center">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border',
            winner === 'player' && 'bg-secondary-container text-evergreen border-sage/40',
            winner === 'hilito' && 'bg-peony text-evergreen border-mauve/40',
            winner === 'tie' && 'bg-surface-container-low text-evergreen border-[#eedddb]',
            !winner && 'bg-white text-text-muted border-[#eedddb]'
          )}
        >
          {winner === 'player' ? (
            <>
              <Trophy size={13} className="text-sage" /> ¡Ganaste la partida!
            </>
          ) : winner === 'hilito' ? (
            <>
              <Sparkles size={13} className="text-mauve" /> ¡Ganó Hilito esta vez!
            </>
          ) : winner === 'tie' ? (
            '¡Empate! Nadie cedió un punto'
          ) : isHilitoThinking ? (
            'Hilito está pensando su jugada...'
          ) : (
            'Tu turno: elegí una casilla'
          )}
        </span>
      </div>

      {/* 3x3 Board */}
      <div className="grid grid-cols-3 gap-2.5 max-w-[272px] w-full mx-auto">
        {board.map((cell, idx) => {
          const isWinningCell = line?.includes(idx) ?? false;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellClick(idx)}
              disabled={cell !== null || winner !== null || isHilitoThinking}
              className={cn(
                'aspect-square rounded-2xl border-2 text-3xl flex items-center justify-center transition-all duration-200 select-none',
                isWinningCell && winner === 'player' && 'bg-secondary-container/80 border-sage scale-[1.03] shadow-sm',
                isWinningCell && winner === 'hilito' && 'bg-peony/80 border-mauve scale-[1.03] shadow-sm',
                !isWinningCell && cell === null && !winner && 'bg-surface-container-low/80 hover:bg-peony/25 border-[#eedddb] hover:border-mauve/60 cursor-pointer active:scale-95',
                !isWinningCell && (cell !== null || winner !== null) && 'bg-white border-[#eedddb]/80'
              )}
              aria-label={`Casilla ${idx + 1}`}
            >
              {cell === 'player' && <span className="animate-speech-pop">🧶</span>}
              {cell === 'hilito' && <span className="animate-speech-pop">🐑</span>}
            </button>
          );
        })}
      </div>

      {/* Reset button */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={resetBoard}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white hover:bg-peony/35 border border-[#eedddb] text-evergreen transition-all active:scale-95"
        >
          <RotateCcw size={13} className="text-mauve" />
          Nueva partida
        </button>
      </div>
    </div>
  );
}
