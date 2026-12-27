import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  Cloud,
  CloudOff,
  Download,
  Gamepad2,
  Heart,
  Image as ImageIcon,
  Palette,
  RotateCcw,
  Save,
  Shirt,
  Shuffle,
  Smile,
  Sparkles,
  Trash2,
  User,
  Wand2,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { HilitoAvatar } from './components/HilitoAvatar';
import { HilitoGamesHub } from './games/HilitoGamesHub';
import {
  BG_PALETTES,
  EAR_OPTIONS,
  EFFECT_OPTIONS,
  EXPRESSION_OPTIONS,
  GLASSES_OPTIONS,
  HEADWEAR_OPTIONS,
  HILITO_PET_LINES,
  OFFICIAL_PRESETS,
  OUTFIT_OPTIONS,
  STATUS_SUGGESTIONS,
  TOOL_OPTIONS,
  WOOL_PALETTES,
  YARN_PALETTES,
} from './data/options';
import { useAvatar } from './hooks/useAvatar';
import { AvatarConfig, BgColorId, WoolColorId, YarnColorId } from './types';
import { downloadAvatarPng, downloadAvatarSvg } from './utils/exportAvatar';

type StudioMode = 'vestidor' | 'jueguitos';
type CustomizerTab = 'lana' | 'carita' | 'ropa' | 'manos' | 'perfil';

const TABS: Array<{ id: CustomizerTab; label: string; icon: React.ElementType }> = [
  { id: 'lana', label: 'Lana y Fondo', icon: Palette },
  { id: 'carita', label: 'Carita', icon: Smile },
  { id: 'ropa', label: 'Cabeza y Ropa', icon: Shirt },
  { id: 'manos', label: 'Manos y Vibra', icon: Wand2 },
  { id: 'perfil', label: 'Perfil y Armario', icon: User },
];

function OptionPreviewCard({
  label,
  hint,
  selected,
  previewConfig,
  onClick,
}: {
  label: string;
  hint?: string;
  selected: boolean;
  previewConfig: AvatarConfig;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group relative flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border transition-all duration-200 text-center active:scale-95',
        selected
          ? 'bg-peony/35 border-mauve shadow-[0_6px_18px_-4px_rgba(216,149,155,0.4)]'
          : 'bg-surface-container-low/70 hover:bg-white border-[#eedddb]/70 hover:border-mauve/60'
      )}
    >
      {selected && (
        <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-mauve text-white flex items-center justify-center shadow-xs">
          <Check size={11} strokeWidth={3} />
        </span>
      )}
      <div className="w-16 h-16 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <HilitoAvatar config={previewConfig} size={64} />
      </div>
      <div className="leading-tight">
        <p className="text-xs font-semibold text-evergreen">{label}</p>
        {hint && <p className="text-[10px] text-text-muted mt-0.5">{hint}</p>}
      </div>
    </button>
  );
}

export function AvatarStudioPage() {
  const {
    state,
    avatar,
    profile,
    syncStatus,
    updateAvatar,
    setFullAvatar,
    updateProfile,
    randomizeAvatar,
    resetAvatar,
    saveToWardrobe,
    deleteFromWardrobe,
    applyWardrobeOutfit,
    saveNow,
  } = useAvatar();

  const svgRef = useRef<SVGSVGElement | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const studioMode: StudioMode = searchParams.get('modo') === 'jueguitos' ? 'jueguitos' : 'vestidor';
  const setStudioMode = (mode: StudioMode) => {
    if (mode === 'jueguitos') {
      setSearchParams({ modo: 'jueguitos' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };
  const [activeTab, setActiveTab] = useState<CustomizerTab>('lana');
  const [boingKey, setBoingKey] = useState(0);
  const [speechText, setSpeechText] = useState<string | null>(null);
  const [petCount, setPetCount] = useState(0);
  const [outfitName, setOutfitName] = useState('');
  const [exportingPng, setExportingPng] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const speechTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2400);
  };

  const triggerHilitoReaction = (customMessage?: string, nextCount?: number) => {
    setBoingKey((k) => k + 1);
    const index = (nextCount ?? petCount) % HILITO_PET_LINES.length;
    const msg = customMessage || HILITO_PET_LINES[index];
    setSpeechText(msg);

    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => setSpeechText(null), 2600);
  };

  const handlePetHilito = () => {
    const next = petCount + 1;
    setPetCount(next);
    triggerHilitoReaction(undefined, next - 1);
  };

  const handleSelectPatch = (patch: Partial<AvatarConfig>) => {
    updateAvatar(patch);
    setBoingKey((k) => k + 1);
  };

  const handleRandomize = () => {
    randomizeAvatar();
    triggerHilitoReaction('¡Look sorpresa listo! ✨');
  };

  const handleReset = () => {
    resetAvatar();
    triggerHilitoReaction('¡De vuelta al Hilito clásico! 🌿');
  };

  const handleApplyPreset = (presetAvatar: AvatarConfig, presetName: string) => {
    setFullAvatar(presetAvatar);
    triggerHilitoReaction(`¡Modo ${presetName} activado! 🧶`);
  };

  const handleSaveWardrobe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!outfitName.trim()) return;
    const ok = saveToWardrobe(outfitName);
    if (ok) {
      showToast(`Look "${outfitName.trim()}" guardado en tu armario`);
      triggerHilitoReaction('¡Guardado en mi armario! 💕');
      setOutfitName('');
    }
  };

  const handleDownloadSvg = () => {
    const slug = (profile.displayName || 'hilito').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const ok = downloadAvatarSvg(svgRef.current, `hilito-${slug}.svg`);
    if (ok) showToast('SVG modular descargado');
  };

  const handleDownloadPng = async () => {
    setExportingPng(true);
    try {
      const slug = (profile.displayName || 'hilito').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const ok = await downloadAvatarPng(svgRef.current, `hilito-${slug}.png`, 1024);
      if (ok) showToast('Imagen PNG (1024×1024) descargada');
    } finally {
      setExportingPng(false);
    }
  };

  const handleManualSave = async () => {
    await saveNow();
    showToast('Tu Hilito quedó guardado');
    triggerHilitoReaction('¡Guardado para siempre! 💖');
  };

  return (
    <div className="py-8 page-enter">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-1">
            Mi Espacio · Vestidor Interactivo
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="section-title">Mi Hilito</h1>
            <span
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors',
                syncStatus === 'saving' && 'bg-surface-container-low text-text-muted border-[#eedddb]',
                syncStatus === 'saved' && 'bg-secondary-container/70 text-evergreen border-sage/30',
                syncStatus === 'offline' && 'bg-peony/40 text-evergreen border-mauve/40',
                syncStatus === 'idle' && 'bg-white text-text-muted border-[#eedddb]'
              )}
            >
              {syncStatus === 'offline' ? (
                <>
                  <CloudOff size={12} />
                  Guardado en este dispositivo
                </>
              ) : syncStatus === 'saving' ? (
                <>
                  <Cloud size={12} className="animate-pulse text-mauve" />
                  Guardando...
                </>
              ) : (
                <>
                  <Check size={12} className="text-sage" />
                  Sincronizado
                </>
              )}
            </span>
          </div>
          <p className="text-sm text-text-muted mt-1">
            Personalizá a tu mascota de Entre Hilos a modo de juego. Los cambios se ven al instante en todo el sistema.
          </p>
        </div>

        {toastMessage && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-evergreen text-white text-xs font-semibold shadow-card animate-phrase-in self-start sm:self-auto">
            <Sparkles size={13} className="text-peony" />
            {toastMessage}
          </div>
        )}
      </div>

      {/* ── Main Two-Column Studio ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── Left Column: Interactive Hilito Stage ── */}
        <section
          aria-label="Vista previa interactiva de Hilito"
          className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-4"
        >
          <div className="card-craft overflow-hidden">
            {/* Stage canvas */}
            <div className="relative bg-gradient-to-b from-[#fdf3f4] via-[#faf9f7] to-white px-6 pt-8 pb-6 flex flex-col items-center">
              {/* Top tiny pet counter */}
              <div className="w-full flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-text-muted bg-white/80 px-3 py-1 rounded-full border border-[#eedddb]/70">
                  <Sparkles size={11} className="text-mauve" />
                  Tocá a Hilito para mimarlo
                </span>
                {petCount > 0 && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-on-primary-container bg-peony/70 px-2.5 py-1 rounded-full animate-phrase-in">
                    <Heart size={11} className="fill-mauve text-mauve" />
                    {petCount}
                  </span>
                )}
              </div>

              {/* Speech bubble */}
              <div className="h-9 flex items-center justify-center mb-1">
                {speechText && (
                  <div
                    key={boingKey}
                    className="relative px-4 py-1.5 rounded-2xl bg-white border border-[#eedddb] shadow-sm text-xs font-semibold text-evergreen animate-speech-pop"
                  >
                    {speechText}
                    <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-2.5 h-2.5 bg-white border-r border-b border-[#eedddb] rotate-45" />
                  </div>
                )}
              </div>

              {/* Clickable animated Hilito */}
              <button
                type="button"
                onClick={handlePetHilito}
                className="relative group focus:outline-none cursor-pointer select-none my-1"
                aria-label="Mimar a Hilito"
              >
                <div
                  key={boingKey}
                  className={cn(
                    'transition-transform duration-200 group-hover:scale-[1.03]',
                    boingKey > 0 ? 'animate-hilito-boing' : 'animate-hilito-float'
                  )}
                >
                  <HilitoAvatar
                    config={avatar}
                    size={260}
                    svgRef={svgRef}
                    className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-[0_12px_24px_rgba(72,60,53,0.08)]"
                    title={`Hilito de ${profile.displayName || 'Guada'}`}
                  />
                </div>
              </button>

              {/* Profile Card Live Preview (matching design guide) */}
              <div className="w-full mt-4 p-3.5 rounded-2xl bg-white border border-[#eedddb]/80 shadow-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative flex-shrink-0">
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-surface-container-low border border-[#eedddb]/80 flex items-center justify-center">
                      <HilitoAvatar config={avatar} size={44} />
                    </div>
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-sage border-2 border-white"
                      title="Activa en el taller"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-evergreen truncate">
                      {profile.displayName || 'Guada'}
                    </p>
                    <p className="text-xs text-text-muted truncate">
                      {profile.status || 'Artesana de Entre Hilos'}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-secondary-container/70 text-evergreen flex-shrink-0">
                  Vista en vivo
                </span>
              </div>
            </div>

            {/* Playful action controls */}
            <div className="px-5 py-4 bg-surface-container-low/50 border-t border-[#eedddb]/60 flex flex-col gap-2.5">
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-peony/35 border border-[#eedddb] text-xs font-semibold text-evergreen transition-all active:scale-95"
                >
                  <Shuffle size={14} className="text-mauve" />
                  <span>Aleatorio</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-surface-container border border-[#eedddb] text-xs font-semibold text-text-muted hover:text-evergreen transition-all active:scale-95"
                >
                  <RotateCcw size={14} />
                  <span>Clásico</span>
                </button>
                <button
                  type="button"
                  onClick={handleManualSave}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-mauve hover:bg-[#c98288] text-white text-xs font-semibold shadow-xs transition-all active:scale-95"
                >
                  <Save size={14} />
                  <span>Guardar</span>
                </button>
              </div>

              {/* Export buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={exportingPng}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/80 hover:bg-white border border-[#eedddb]/80 text-xs font-semibold text-evergreen transition-all active:scale-95 disabled:opacity-50"
                >
                  <ImageIcon size={13} className="text-sage" />
                  <span>{exportingPng ? 'Generando...' : 'Descargar PNG'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/80 hover:bg-white border border-[#eedddb]/80 text-xs font-semibold text-evergreen transition-all active:scale-95"
                >
                  <Download size={13} className="text-mauve" />
                  <span>Descargar SVG</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Right Column: Mode Switcher + Vestidor / Jueguitos ── */}
        <section className="lg:col-span-7 flex flex-col gap-5">
          {/* Prominent 2-Mode Switcher (always visible, no horizontal scroll) */}
          <div className="grid grid-cols-2 gap-2.5 p-1.5 rounded-2xl bg-white border border-[#eedddb]/80 shadow-card">
            <button
              type="button"
              onClick={() => setStudioMode('vestidor')}
              className={cn(
                'flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200',
                studioMode === 'vestidor'
                  ? 'bg-peony text-evergreen shadow-xs'
                  : 'text-text-muted hover:text-evergreen hover:bg-surface-container-low'
              )}
            >
              <Palette size={16} />
              <span>Vestidor</span>
            </button>

            <button
              type="button"
              onClick={() => setStudioMode('jueguitos')}
              className={cn(
                'flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200',
                studioMode === 'jueguitos'
                  ? 'bg-peony text-evergreen shadow-xs'
                  : 'text-text-muted hover:text-evergreen hover:bg-surface-container-low'
              )}
            >
              <Gamepad2 size={16} />
              <span>Jueguitos</span>
              <span
                className={cn(
                  'px-2 py-0.5 rounded-full text-[10px] font-extrabold',
                  studioMode === 'jueguitos'
                    ? 'bg-white/90 text-evergreen'
                    : 'bg-secondary-container/80 text-evergreen'
                )}
              >
                4
              </span>
            </button>
          </div>

          {studioMode === 'jueguitos' ? (
            <div className="card-craft p-5 sm:p-6">
              <HilitoGamesHub
                displayName={profile.displayName || 'Guada'}
                onHilitoReact={(msg) => triggerHilitoReaction(msg)}
              />
            </div>
          ) : (
            <>
              {/* Quick Presets (official looks from the guide) */}
              <div className="card-craft p-5">
                <div className="flex items-center justify-between mb-3.5">
                  <div>
                    <h2 className="text-sm font-bold text-evergreen">Looks Listos de Hilito</h2>
                    <p className="text-xs text-text-muted">Probá los estados de la guía con un clic y después personalizalos</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                  {OFFICIAL_PRESETS.map((preset) => {
                    const isChristmas = preset.id === 'navidad' || preset.id === 'reno_navidad';
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleApplyPreset(preset.avatar, preset.name)}
                        className={cn(
                          'group relative flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border transition-all text-center active:scale-[0.98]',
                          isChristmas
                            ? 'bg-[#f4f8f3] hover:bg-[#eaf2e8] border-[#c8dec9] hover:border-[#7e9b76]'
                            : 'bg-surface-container-low/75 hover:bg-peony/30 border-[#eedddb]/70 hover:border-mauve/60'
                        )}
                        title={preset.description}
                      >
                        <div className="w-14 h-14 flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
                          <HilitoAvatar config={preset.avatar} size={56} />
                        </div>
                        <p className="text-xs font-bold text-evergreen leading-tight">{preset.name}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Customizer Card with Category Tabs */}
              <div className="card-craft overflow-hidden">
                {/* Tab Navigation (wrapped, zero horizontal scroll) */}
                <div className="px-4 pt-4 pb-3 border-b border-[#eedddb]/60 bg-surface/60">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {TABS.map(({ id, label, icon: Icon }) => {
                      const isActive = activeTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveTab(id)}
                          className={cn(
                            'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200',
                            isActive
                              ? 'bg-peony text-evergreen shadow-xs'
                              : 'text-text-muted hover:text-evergreen hover:bg-surface-container'
                          )}
                        >
                          <Icon size={14} />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

            {/* Tab Body */}
            <div className="p-5 sm:p-6 flex flex-col gap-6">
              {/* TAB 1: LANA Y FONDO */}
              {activeTab === 'lana' && (
                <>
                  {/* Lana Base */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Lana Base (Paleta de Color)
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {(Object.keys(WOOL_PALETTES) as WoolColorId[]).map((id) => {
                        const item = WOOL_PALETTES[id];
                        const selected = avatar.woolColor === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleSelectPatch({ woolColor: id })}
                            className={cn(
                              'flex items-center gap-3 p-3 rounded-2xl border transition-all text-left active:scale-95',
                              selected
                                ? 'bg-peony/30 border-mauve shadow-xs'
                                : 'bg-surface-container-low/60 hover:bg-white border-[#eedddb]/70'
                            )}
                          >
                            <span
                              className="w-9 h-9 rounded-full border-2 border-[#483C35]/70 flex items-center justify-center flex-shrink-0 shadow-xs"
                              style={{ backgroundColor: item.fill }}
                            >
                              {selected && <Check size={14} className="text-[#483C35]" strokeWidth={3} />}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-evergreen truncate">{item.label}</p>
                              <p className="text-[10px] text-text-muted font-mono">{item.subtitle}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Orejas intercambiables */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Orejas de Lana (Intercambiables)
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {EAR_OPTIONS.map((opt) => (
                        <OptionPreviewCard
                          key={opt.id}
                          label={opt.label}
                          hint={opt.hint}
                          selected={avatar.ears === opt.id}
                          previewConfig={{ ...avatar, ears: opt.id }}
                          onClick={() => handleSelectPatch({ ears: opt.id })}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Color del Ovillo */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Color del Ovillo de Lana
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {(Object.keys(YARN_PALETTES) as YarnColorId[]).map((id) => {
                        const item = YARN_PALETTES[id];
                        const selected = avatar.yarnColor === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleSelectPatch({ yarnColor: id })}
                            className={cn(
                              'inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all active:scale-95',
                              selected
                                ? 'bg-peony/35 border-mauve text-evergreen shadow-xs'
                                : 'bg-white border-[#eedddb] text-text-muted hover:text-evergreen'
                            )}
                          >
                            <span
                              className="w-5 h-5 rounded-full border border-[#483C35]/50 flex items-center justify-center"
                              style={{ backgroundColor: item.fill }}
                            >
                              {selected && <Check size={10} className="text-white" strokeWidth={3} />}
                            </span>
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fondo Circular */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Fondo Circular Pastel
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {(Object.keys(BG_PALETTES) as BgColorId[]).map((id) => {
                        const item = BG_PALETTES[id];
                        const selected = avatar.bgColor === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleSelectPatch({ bgColor: id })}
                            className={cn(
                              'inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all active:scale-95',
                              selected
                                ? 'bg-peony/35 border-mauve text-evergreen shadow-xs'
                                : 'bg-white border-[#eedddb] text-text-muted hover:text-evergreen'
                            )}
                          >
                            <span
                              className="w-5 h-5 rounded-full border border-[#483C35]/30 flex items-center justify-center"
                              style={{
                                background:
                                  id === 'ninguno'
                                    ? 'repeating-conic-gradient(#e5dfd8 0% 25%, #ffffff 0% 50%) 50% / 8px 8px'
                                    : item.fill,
                              }}
                            >
                              {selected && <Check size={10} className="text-evergreen" strokeWidth={3} />}
                            </span>
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* TAB 2: CARITA */}
              {activeTab === 'carita' && (
                <>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Expresión Facial Bordada
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {EXPRESSION_OPTIONS.map((opt) => (
                        <OptionPreviewCard
                          key={opt.id}
                          label={`${opt.emoji} ${opt.label}`}
                          selected={avatar.expression === opt.id}
                          previewConfig={{ ...avatar, expression: opt.id }}
                          onClick={() => handleSelectPatch({ expression: opt.id })}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Anteojos / Lentes
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {GLASSES_OPTIONS.map((opt) => (
                        <OptionPreviewCard
                          key={opt.id}
                          label={opt.label}
                          selected={avatar.glasses === opt.id}
                          previewConfig={{ ...avatar, glasses: opt.id }}
                          onClick={() => handleSelectPatch({ glasses: opt.id })}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* TAB 3: CABEZA Y ROPA */}
              {activeTab === 'ropa' && (
                <>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Brote y Sombreros
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {HEADWEAR_OPTIONS.map((opt) => (
                        <OptionPreviewCard
                          key={opt.id}
                          label={opt.label}
                          selected={avatar.headwear === opt.id}
                          previewConfig={{ ...avatar, headwear: opt.id }}
                          onClick={() => handleSelectPatch({ headwear: opt.id })}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Ropa y Accesorios de Taller
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {OUTFIT_OPTIONS.map((opt) => (
                        <OptionPreviewCard
                          key={opt.id}
                          label={opt.label}
                          selected={avatar.outfit === opt.id}
                          previewConfig={{ ...avatar, outfit: opt.id }}
                          onClick={() => handleSelectPatch({ outfit: opt.id })}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* TAB 4: MANOS Y VIBRA */}
              {activeTab === 'manos' && (
                <>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Herramientas y Objetos en Manos
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {TOOL_OPTIONS.map((opt) => (
                        <OptionPreviewCard
                          key={opt.id}
                          label={opt.label}
                          selected={avatar.tool === opt.id}
                          previewConfig={{ ...avatar, tool: opt.id }}
                          onClick={() => handleSelectPatch({ tool: opt.id })}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Efectos y Vibra Especial
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {EFFECT_OPTIONS.map((opt) => (
                        <OptionPreviewCard
                          key={opt.id}
                          label={opt.label}
                          selected={avatar.effect === opt.id}
                          previewConfig={{ ...avatar, effect: opt.id }}
                          onClick={() => handleSelectPatch({ effect: opt.id })}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* TAB 5: PERFIL Y ARMARIO */}
              {activeTab === 'perfil' && (
                <>
                  {/* Nombre y estado visible */}
                  <div className="flex flex-col gap-4">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                        Tu Perfil en Entre Hilos
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="avatar-display-name" className="label-craft text-xs">
                            Nombre o apodo
                          </label>
                          <input
                            id="avatar-display-name"
                            type="text"
                            maxLength={32}
                            value={profile.displayName}
                            onChange={(e) => updateProfile({ displayName: e.target.value })}
                            placeholder="Ej: Guada, Guadix..."
                            className="input-craft py-2.5"
                          />
                        </div>
                        <div>
                          <label htmlFor="avatar-status" className="label-craft text-xs">
                            Estado actual
                          </label>
                          <input
                            id="avatar-status"
                            type="text"
                            maxLength={40}
                            value={profile.status}
                            onChange={(e) => updateProfile({ status: e.target.value })}
                            placeholder="Ej: Tejiendo..."
                            className="input-craft py-2.5"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {STATUS_SUGGESTIONS.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => updateProfile({ status: suggestion })}
                            className={cn(
                              'px-3 py-1 rounded-full text-xs font-medium border transition-colors',
                              profile.status === suggestion
                                ? 'bg-secondary-container text-evergreen border-sage/40 font-semibold'
                                : 'bg-surface-container-low text-text-muted hover:text-evergreen border-[#eedddb]/70'
                            )}
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Armario de Looks Guardados */}
                  <div className="pt-4 border-t border-[#eedddb]/60">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                          Mi Armario de Looks ({state.wardrobe.length}/8)
                        </h3>
                        <p className="text-xs text-text-muted mt-0.5">
                          Guardá combinaciones favoritas para cambiarlas en un toque
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleSaveWardrobe} className="flex flex-col sm:flex-row gap-2 mb-4">
                      <input
                        type="text"
                        maxLength={40}
                        value={outfitName}
                        onChange={(e) => setOutfitName(e.target.value)}
                        placeholder="Nombre del look (ej: Modo Feria, Invierno...)"
                        className="input-craft py-2.5 flex-1"
                        disabled={state.wardrobe.length >= 8}
                      />
                      <button
                        type="submit"
                        disabled={!outfitName.trim() || state.wardrobe.length >= 8}
                        className="btn-primary py-2.5 px-5 text-xs justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Heart size={13} />
                        Guardar look
                      </button>
                    </form>

                    {state.wardrobe.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-[#eedddb] bg-surface-container-low/50 p-6 text-center">
                        <p className="text-xs font-semibold text-evergreen">
                          Tu armario todavía está vacío
                        </p>
                        <p className="text-xs text-text-muted mt-1">
                          Armá una combinación linda de Hilito y guardala acá arriba para usarla cuando quieras.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {state.wardrobe.map((item) => (
                          <div
                            key={item.id}
                            className="group relative flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-surface-container-low/70 hover:bg-peony/25 border border-[#eedddb]/70 transition-all"
                          >
                            <button
                              type="button"
                              onClick={() => deleteFromWardrobe(item.id)}
                              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/80 hover:bg-[#ffdad6] text-text-muted hover:text-[#93000a] flex items-center justify-center opacity-80 sm:opacity-0 group-hover:opacity-100 transition-all"
                              title="Eliminar look"
                              aria-label={`Eliminar look ${item.name}`}
                            >
                              <Trash2 size={12} />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                applyWardrobeOutfit(item.id);
                                triggerHilitoReaction(`¡Look "${item.name}" puesto! ✨`);
                              }}
                              className="flex flex-col items-center gap-1.5 w-full"
                            >
                              <HilitoAvatar config={item.avatar} size={68} />
                              <span className="text-xs font-semibold text-evergreen truncate max-w-full">
                                {item.name}
                              </span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
