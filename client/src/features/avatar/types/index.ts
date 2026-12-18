export type WoolColorId = 'crudo' | 'rosa' | 'menta' | 'celeste' | 'lavanda' | 'durazno';
export type YarnColorId = 'mauve' | 'terracota' | 'salvia' | 'celeste' | 'mostaza' | 'lavanda' | 'crudo';
export type BgColorId = 'peony' | 'mist' | 'menta' | 'celeste' | 'lavanda' | 'durazno' | 'pino_navidad' | 'ninguno';
export type EarStyleId = 'oveja' | 'osito' | 'conejo' | 'gatito';
export type ExpressionId = 'feliz' | 'concentrada' | 'celebrando' | 'sorprendida' | 'guino' | 'enamorada';
export type GlassesId = 'ninguno' | 'redondos' | 'corazon' | 'sol';
export type HeadwearId =
  | 'brote'
  | 'gorro_invierno'
  | 'gorro_fiesta'
  | 'gorro_navidad'
  | 'cuernos_reno'
  | 'mono_cabeza'
  | 'flor'
  | 'corona'
  | 'boina'
  | 'ninguno';
export type OutfitId =
  | 'ninguna'
  | 'delantal'
  | 'bufanda'
  | 'cinta_metrica'
  | 'mono'
  | 'sweater'
  | 'sweater_navidad'
  | 'capa_navidad';
export type ToolId =
  | 'aguja_ovillo'
  | 'tejiendo'
  | 'cartel_pedido'
  | 'lupa'
  | 'mate_cafe'
  | 'corazon_tejido'
  | 'regalito'
  | 'baston_caramelo'
  | 'ninguna';
export type EffectId =
  | 'ninguno'
  | 'confeti'
  | 'alerta'
  | 'corazones'
  | 'brillitos'
  | 'nieve'
  | 'luces_navidad';

export interface AvatarConfig {
  woolColor: WoolColorId;
  yarnColor: YarnColorId;
  bgColor: BgColorId;
  ears: EarStyleId;
  expression: ExpressionId;
  glasses: GlassesId;
  headwear: HeadwearId;
  outfit: OutfitId;
  tool: ToolId;
  effect: EffectId;
}

export interface AvatarProfile {
  displayName: string;
  status: string;
}

export interface SavedOutfit {
  id: string;
  name: string;
  avatar: AvatarConfig;
}

export interface AvatarState {
  avatar: AvatarConfig;
  profile: AvatarProfile;
  wardrobe: SavedOutfit[];
}

export interface AvatarPreset {
  id: string;
  name: string;
  description: string;
  avatar: AvatarConfig;
}
