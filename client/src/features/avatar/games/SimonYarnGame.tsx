import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import { cn } from '../../../lib/utils';

type PadId = 'rosa' | 'salvia' | 'mostaza' | 'celeste';
type GamePhase = 'idle' | 'showing' | 'input' | 'gameover';

interface YarnPad {
  id: PadId;
  label: string;
  baseColor: string;
  litColor: string;
  ringColor: string;
  freq: number;
}

const SIMON_BEST_KEY = 'eh_game_simon_best_v1';

const PADS: YarnPad[] = [
  {
    id: 'rosa',
    label: 'Rosa Mauve',
    baseColor: '#e6aab1',
    litColor: '#f7cfd4',
    ringColor: 'rgba(216, 149, 155, 0.65)',
    freq: 329.63, // E4
  },
  {
    id: 'salvia',
    label: 'Salvia',
    baseColor: '#9ab391',
    litColor: '#cde2c4',
    ringColor: 'rgba(130, 150, 114, 0.65)',
    freq: 392.0, // G4
  },
  {
    id: 'mostaza',
    label: 'Miel',
    baseColor: '#e7c47a',
    litColor: '#f9e3ae',
    ringColor: 'rgba(228, 189, 108, 0.65)',
    freq: 440.0, // A4
  },
  {
    id: 'celeste',
    label: 'Celeste',
    baseColor: '#9abbd0',
    litColor: '#cce2f0',
    ringColor: 'rgba(147, 183, 206, 0.65)',
    freq: 523.25, // C5
  },
];

function readBest(): number {
  try {
    const n = Number(localStorage.getItem(SIMON_BEST_KEY));
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

function writeBest(level: number): void {
  try {
    localStorage.setItem(SIMON_BEST_KEY, String(level));
  } catch {
    // ignore storage errors
  }
}

function randomPadId(): PadId {
  return PADS[Math.floor(Math.random() * PADS.length)].id;
}

export function SimonYarnGame({
  onHilitoReact,
}: {
  onHilitoReact: (msg: string) => void;
}) {
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [sequence, setSequence] = useState<PadId[]>([]);
  const [playerStep, setPlayerStep] = useState(0);
  const [litPad, setLitPad] = useState<PadId | null>(null);
  const [bestLevel, setBestLevel] = useState<number>(() => readBest());
  const [soundEnabled, setSoundEnabled] = useState(true);

  const timersRef = useRef<number[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [clearAllTimers]);

  const playTone = useCallback(
    (freq: number, durationMs = 240) => {
      if (!soundEnabled) return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtor();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + durationMs / 1000);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + durationMs / 1000 + 0.03);
      } catch {
        // Ignore audio restrictions silently
      }
    },
    [soundEnabled]
  );

  const playSequence = useCallback(
    (seq: PadId[]) => {
      clearAllTimers();
      setPhase('showing');
      setPlayerStep(0);
      setLitPad(null);

      const stepGap = Math.max(460, 640 - seq.length * 16);
      const litDuration = Math.max(260, 380 - seq.length * 10);

      seq.forEach((padId, idx) => {
        const startAt = 320 + idx * stepGap;
        const pad = PADS.find((p) => p.id === padId);

        const tOn = window.setTimeout(() => {
          setLitPad(padId);
          if (pad) playTone(pad.freq, litDuration);
        }, startAt);

        const tOff = window.setTimeout(() => {
          setLitPad(null);
        }, startAt + litDuration);

        timersRef.current.push(tOn, tOff);
      });

      const tDone = window.setTimeout(() => {
        setPhase('input');
      }, 320 + seq.length * stepGap + 80);

      timersRef.current.push(tDone);
    },
    [clearAllTimers, playTone]
  );

  const startGame = () => {
    const firstSeq: PadId[] = [randomPadId()];
    setSequence(firstSeq);
    onHilitoReact('¡Prestá atención al orden de los ovillos! 👀🧶');
    playSequence(firstSeq);
  };

  const handlePadPress = (pad: YarnPad) => {
    if (phase !== 'input') return;

    setLitPad(pad.id);
    playTone(pad.freq, 200);
    const tOff = window.setTimeout(() => setLitPad(null), 200);
    timersRef.current.push(tOff);

    const expected = sequence[playerStep];
    if (pad.id !== expected) {
      clearAllTimers();
      setLitPad(null);
      setPhase('gameover');
      playTone(196, 360);
      const reached = Math.max(0, sequence.length - 1);
      onHilitoReact(
        reached >= 4
          ? `¡Llegaste al nivel ${reached}! ¡Súper bien! 🌟`
          : '¡Casi! Probamos otra rondita juntas 💕'
      );
      return;
    }

    const nextStep = playerStep + 1;
    if (nextStep === sequence.length) {
      const completedLevel = sequence.length;
      if (completedLevel > bestLevel) {
        setBestLevel(completedLevel);
        writeBest(completedLevel);
        if (completedLevel >= 3) {
          onHilitoReact(`¡Nuevo récord en Simón: nivel ${completedLevel}! 🏆`);
        }
      } else if (completedLevel % 3 === 0) {
        onHilitoReact(`¡Nivel ${completedLevel} superado! Qué concentración ✨`);
      }

      const nextSeq: PadId[] = [...sequence, randomPadId()];
      setSequence(nextSeq);
      setPhase('showing');
      const tNext = window.setTimeout(() => {
        playSequence(nextSeq);
      }, 520);
      timersRef.current.push(tNext);
    } else {
      setPlayerStep(nextStep);
    }
  };

  const currentLevel = phase === 'idle' ? 0 : sequence.length;

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-evergreen">Simón de Ovillos</h3>
          <p className="text-xs text-text-muted">Memorizá y repetí la secuencia de colores de lana</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className="w-8 h-8 rounded-full bg-surface-container-low hover:bg-peony/35 border border-[#eedddb] flex items-center justify-center text-evergreen transition-colors"
            title={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
            aria-label={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} className="text-text-muted" />}
          </button>

          <span className="px-3 py-1 rounded-full bg-surface-container-low border border-[#eedddb] text-xs font-semibold text-evergreen">
            Nivel: <strong className="font-extrabold">{currentLevel}</strong>
          </span>

          {bestLevel > 0 && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container/70 border border-sage/30 text-xs font-semibold text-evergreen">
              <Trophy size={11} className="text-sage" />
              Récord: {bestLevel}
            </span>
          )}
        </div>
      </div>

      {/* Status pill */}
      <div className="flex justify-center">
        <span
          className={cn(
            'px-3.5 py-1.5 rounded-full text-xs font-semibold border',
            phase === 'showing' && 'bg-peony/55 text-evergreen border-mauve/40',
            phase === 'input' && 'bg-secondary-container/70 text-evergreen border-sage/40',
            phase === 'gameover' && 'bg-[#ffdad6]/70 text-[#93000a] border-[#e8a8a1]',
            phase === 'idle' && 'bg-white text-text-muted border-[#eedddb]'
          )}
        >
          {phase === 'idle' && 'Tocá "Empezar" para ver la secuencia'}
          {phase === 'showing' && 'Observá los ovillos...'}
          {phase === 'input' && `Tu turno (${playerStep}/${sequence.length})`}
          {phase === 'gameover' && `¡Ups! Te confundiste en el nivel ${sequence.length}`}
        </span>
      </div>

      {/* 2x2 Yarn Color Pads */}
      <div className="grid grid-cols-2 gap-3 max-w-[280px] w-full mx-auto">
        {PADS.map((pad) => {
          const isLit = litPad === pad.id;
          return (
            <button
              key={pad.id}
              type="button"
              disabled={phase !== 'input'}
              onClick={() => handlePadPress(pad)}
              style={{
                backgroundColor: isLit ? pad.litColor : pad.baseColor,
                boxShadow: isLit ? `0 0 0 6px ${pad.ringColor}, 0 12px 24px -6px ${pad.ringColor}` : undefined,
              }}
              className={cn(
                'aspect-square rounded-3xl border-2 border-[#483C35]/20 flex flex-col items-center justify-center gap-1.5 transition-all duration-150 select-none',
                isLit ? 'scale-105 brightness-105' : 'opacity-90',
                phase === 'input' ? 'cursor-pointer hover:opacity-100 active:scale-95' : 'cursor-default'
              )}
              aria-label={`Ovillo ${pad.label}`}
            >
              <span className="text-3xl drop-shadow-xs">🧶</span>
              <span className="text-[11px] font-bold text-[#344c3d] bg-white/75 px-2.5 py-0.5 rounded-full">
                {pad.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Action button */}
      <div className="flex justify-center pt-1">
        {phase === 'idle' || phase === 'gameover' ? (
          <button
            type="button"
            onClick={startGame}
            className="btn-primary py-2.5 px-6 text-xs"
          >
            {phase === 'gameover' ? <RotateCcw size={13} /> : <Play size={13} />}
            {phase === 'gameover' ? 'Volver a intentar' : 'Empezar'}
          </button>
        ) : (
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white hover:bg-peony/35 border border-[#eedddb] text-evergreen transition-all active:scale-95"
          >
            <RotateCcw size={13} className="text-mauve" />
            Reiniciar
          </button>
        )}
      </div>
    </div>
  );
}
