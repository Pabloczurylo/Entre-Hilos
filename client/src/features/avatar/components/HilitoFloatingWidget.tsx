import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Calculator,
  Hash,
  Heart,
  Minus,
  Package,
  RefreshCw,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import { CATEGORY_META } from '../../motivation/data/phrases';
import { useMotivation } from '../../motivation/hooks/useMotivation';
import { HILITO_PET_LINES } from '../data/options';
import { useAvatar } from '../hooks/useAvatar';
import { HilitoAvatar } from './HilitoAvatar';

const MINIMIZED_STORAGE_KEY = 'eh_hilito_widget_minimized';

function getPageContext(pathname: string): { title: string; tip: string } {
  if (pathname === '/') {
    return {
      title: 'En el Dashboard',
      tip: '¡Qué lindo ver cómo crece tu taller hoy!',
    };
  }
  if (pathname.startsWith('/pedidos/nuevo')) {
    return {
      title: 'Nuevo encargo',
      tip: 'Anotemos cada detalle para que quede soñado.',
    };
  }
  if (pathname.startsWith('/pedidos')) {
    return {
      title: 'Con tus pedidos',
      tip: 'Un encargo a la vez, ¡vas súper bien!',
    };
  }
  if (pathname.startsWith('/cotizador')) {
    return {
      title: 'Cotizando trabajo',
      tip: 'Valorá siempre tus horas y tu arte artesanal.',
    };
  }
  if (pathname.startsWith('/lista-precios')) {
    return {
      title: 'Lista de precios',
      tip: 'Precios claros para trabajar tranquila y segura.',
    };
  }
  if (pathname.startsWith('/finanzas')) {
    return {
      title: 'Ordenando finanzas',
      tip: 'Cuidar tus números también es cuidar tu sueño.',
    };
  }
  if (pathname.startsWith('/venta-rapida')) {
    return {
      title: 'Modo feria',
      tip: '¡Muchos éxitos con esas ventas rápidas!',
    };
  }
  if (pathname.startsWith('/contador')) {
    return {
      title: 'Contando vueltas',
      tip: '¡Respirá tranqui, acá no perdemos ni un punto!',
    };
  }
  return {
    title: 'Acompañándote',
    tip: 'Estoy por acá siempre que necesites un mimo.',
  };
}

export function HilitoFloatingWidget() {
  const location = useLocation();
  const { avatar, profile, randomizeAvatar } = useAvatar();
  const { phrase, nextPhrase } = useMotivation();

  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const isOpen = openedPath === location.pathname;
  const setIsOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenedPath((prevPath) => {
      const currentlyOpen = prevPath === location.pathname;
      const shouldOpen = typeof next === 'function' ? next(currentlyOpen) : next;
      return shouldOpen ? location.pathname : null;
    });
  };
  const [isMinimized, setIsMinimized] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(MINIMIZED_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [boingKey, setBoingKey] = useState(0);
  const [petCount, setPetCount] = useState(0);
  const [reactionLine, setReactionLine] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const reactionTimerRef = useRef<number | null>(null);

  // Close on Escape or click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenedPath(null);
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenedPath(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current);
    };
  }, []);

  // Hide floating buddy on the studio page itself where Hilito is already the main star
  if (location.pathname.startsWith('/mi-hilito')) {
    return null;
  }

  const pageContext = getPageContext(location.pathname);
  const category = CATEGORY_META[phrase.category];
  const displayName = profile.displayName?.trim() || 'Guada';

  const setMinimizedPersisted = (next: boolean) => {
    setIsMinimized(next);
    if (next) setIsOpen(false);
    try {
      sessionStorage.setItem(MINIMIZED_STORAGE_KEY, String(next));
    } catch {
      // ignore storage errors
    }
  };

  const triggerReaction = (customText?: string) => {
    setBoingKey((k) => k + 1);
    const next = petCount + 1;
    setPetCount(next);
    const text = customText ?? HILITO_PET_LINES[(next - 1) % HILITO_PET_LINES.length];
    setReactionLine(text);

    if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current);
    reactionTimerRef.current = window.setTimeout(() => setReactionLine(null), 2800);
  };

  const handleNextPhrase = () => {
    setIsSpinning(true);
    setReactionLine(null);
    nextPhrase();
    setBoingKey((k) => k + 1);
    window.setTimeout(() => setIsSpinning(false), 350);
  };

  const handleQuickRandomize = () => {
    randomizeAvatar();
    triggerReaction('¡Me cambié el look en un segundo! ✨');
  };

  // Minimized discreet edge tab (so it never blocks content on mobile or desktop)
  if (isMinimized) {
    return (
      <div className="fixed bottom-5 right-0 z-30">
        <button
          type="button"
          onClick={() => {
            setMinimizedPersisted(false);
            setBoingKey((k) => k + 1);
          }}
          className="group flex items-center gap-1.5 pl-2 pr-2 py-1.5 rounded-l-full bg-white/95 hover:bg-peony/45 border border-r-0 border-[#eedddb] shadow-[0_6px_20px_-4px_rgba(52,76,61,0.16)] transition-all duration-200 hover:pr-3"
          title="Mostrar a Hilito"
          aria-label="Mostrar a Hilito"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
            <HilitoAvatar config={avatar} size={32} />
          </div>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      {/* ── Companion Chat Popover ── */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Compañero Hilito"
          className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-80 max-w-sm bg-white rounded-3xl border border-[#eedddb] shadow-[0_20px_50px_-12px_rgba(52,76,61,0.22)] overflow-hidden animate-modal-in origin-bottom-right"
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-peony/60 via-[#fdf2f3] to-secondary-container/35 px-4 py-3.5 border-b border-[#eedddb]/60 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => triggerReaction()}
                className="relative flex-shrink-0 focus:outline-none cursor-pointer group"
                title="Mimar a Hilito"
                aria-label="Mimar a Hilito"
              >
                <div
                  key={boingKey}
                  className={cn(
                    'w-12 h-12 rounded-full bg-white/90 border border-[#eedddb] shadow-xs overflow-hidden flex items-center justify-center transition-transform group-hover:scale-105',
                    boingKey > 0 && 'animate-hilito-boing'
                  )}
                >
                  <HilitoAvatar config={avatar} size={46} />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-sage border-2 border-white" />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-bold text-evergreen truncate">Hilito</p>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 text-text-muted border border-[#eedddb]/60 truncate">
                    {pageContext.title}
                  </span>
                </div>
                <p className="text-[11px] text-text-muted truncate mt-0.5">
                  {pageContext.tip}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => setMinimizedPersisted(true)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-text-muted hover:text-evergreen hover:bg-white/75 transition-colors"
                title="Esconder a un costado"
                aria-label="Minimizar a Hilito"
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-text-muted hover:text-evergreen hover:bg-white/75 transition-colors"
                title="Cerrar"
                aria-label="Cerrar ventana de Hilito"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Body: Chat-style sweet message bubble */}
          <div className="p-4 flex flex-col gap-3">
            <div className="rounded-2xl rounded-tl-md bg-surface-container-low/85 border border-[#eedddb]/70 p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className={cn(
                    'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold',
                    reactionLine ? 'bg-peony text-evergreen' : category.badgeClass
                  )}
                >
                  <Sparkles size={10} />
                  {reactionLine ? `Hilito para ${displayName}` : category.label}
                </span>

                <button
                  type="button"
                  onClick={handleNextPhrase}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-mauve hover:text-primary transition-colors"
                  title="Ver otra frase"
                >
                  <RefreshCw size={11} className={isSpinning ? 'animate-spin' : undefined} />
                  Otra
                </button>
              </div>

              <p
                key={reactionLine ?? phrase.id}
                className="text-xs sm:text-[13px] font-medium text-evergreen leading-relaxed animate-phrase-in"
              >
                {reactionLine ?? `“${phrase.text}”`}
              </p>
            </div>

            {/* Playful interaction row */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => triggerReaction()}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-peony/40 hover:bg-peony/70 border border-[#eedddb] text-xs font-semibold text-evergreen transition-all active:scale-95"
              >
                <Heart size={13} className="text-mauve fill-mauve/30" />
                Mimar
              </button>
              <button
                type="button"
                onClick={handleQuickRandomize}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container-low hover:bg-secondary-container/50 border border-[#eedddb] text-xs font-semibold text-evergreen transition-all active:scale-95"
              >
                <Shuffle size={13} className="text-sage" />
                Look al azar
              </button>
            </div>

            {/* Main CTA to full customizer */}
            <Link
              to="/mi-hilito"
              onClick={() => setIsOpen(false)}
              className="btn-primary w-full justify-center py-2.5 px-4 text-xs"
            >
              <Sparkles size={14} />
              Personalizar a mi Hilito
            </Link>

            {/* Handy quick-jump shortcuts */}
            <div className="pt-2.5 border-t border-[#eedddb]/60 flex items-center justify-between gap-1.5">
              <Link
                to="/contador"
                onClick={() => setIsOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold text-text-muted hover:text-evergreen hover:bg-surface-container-low transition-colors"
              >
                <Hash size={12} />
                Contador
              </Link>
              <Link
                to="/cotizador"
                onClick={() => setIsOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold text-text-muted hover:text-evergreen hover:bg-surface-container-low transition-colors"
              >
                <Calculator size={12} />
                Cotizador
              </Link>
              <Link
                to="/pedidos/nuevo"
                onClick={() => setIsOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold text-text-muted hover:text-evergreen hover:bg-surface-container-low transition-colors"
              >
                <Package size={12} />
                Pedido
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── Floating Avatar Launcher (Chatbot / Agent Bubble Style) ── */}
      <div className="pointer-events-auto relative flex items-center gap-2.5">
        {/* Desktop subtle greeting pill on hover when closed */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
              setBoingKey((k) => k + 1);
            }}
            className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-peony/40 border border-[#eedddb] shadow-[0_6px_18px_-4px_rgba(52,76,61,0.14)] text-xs font-semibold text-evergreen transition-all duration-200 hover:-translate-y-0.5"
          >
            <Sparkles size={12} className="text-mauve" />
            <span>¡Hola, {displayName}!</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setBoingKey((k) => k + 1);
          }}
          className={cn(
            'group relative rounded-full bg-white border-2 transition-all duration-200 flex items-center justify-center shadow-[0_10px_28px_-4px_rgba(52,76,61,0.2)] active:scale-95',
            'w-14 h-14 sm:w-16 sm:h-16',
            isOpen
              ? 'border-mauve ring-4 ring-peony/55 scale-105'
              : 'border-[#eedddb] hover:border-mauve hover:scale-105 animate-hilito-float'
          )}
          title={isOpen ? 'Cerrar a Hilito' : 'Hablar con Hilito'}
          aria-label={isOpen ? 'Cerrar ventana de Hilito' : 'Abrir a Hilito'}
          aria-expanded={isOpen}
        >
          <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center p-0.5">
            <HilitoAvatar config={avatar} size={60} className="w-full h-full" />
          </div>

          {/* Cute online/companion status dot */}
          <span
            className={cn(
              'absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white transition-colors',
              isOpen ? 'bg-mauve' : 'bg-sage'
            )}
          />
        </button>
      </div>
    </div>
  );
}
