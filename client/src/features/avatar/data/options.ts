import {
  AvatarConfig,
  AvatarPreset,
  AvatarState,
  BgColorId,
  EarStyleId,
  EffectId,
  ExpressionId,
  GlassesId,
  HeadwearId,
  OutfitId,
  ToolId,
  WoolColorId,
  YarnColorId,
} from '../types';

export const HILITO_STROKE = '#483C35';
export const HILITO_WOOD = '#C2A584';
export const HILITO_TERRACOTTA = '#D99B82';

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  woolColor: 'crudo',
  yarnColor: 'mauve',
  bgColor: 'peony',
  ears: 'oveja',
  expression: 'feliz',
  glasses: 'ninguno',
  headwear: 'brote',
  outfit: 'ninguna',
  tool: 'aguja_ovillo',
  effect: 'ninguno',
};

export const DEFAULT_AVATAR_STATE: AvatarState = {
  avatar: DEFAULT_AVATAR_CONFIG,
  profile: {
    displayName: 'Guada',
    status: 'Tejiendo',
  },
  wardrobe: [],
};

// ── Paletas oficiales de la Guía de Diseño ───────────────────────────────
export const WOOL_PALETTES: Record<
  WoolColorId,
  {
    label: string;
    subtitle: string;
    fill: string;
    shade: string;
    stitch: string;
    innerEar: string;
  }
> = {
  crudo: {
    label: 'Lana Cruda',
    subtitle: '#FAF5ED',
    fill: '#FAF5ED',
    shade: '#EDE2D2',
    stitch: '#D8C7B4',
    innerEar: '#EBD7CD',
  },
  rosa: {
    label: 'Rosa Dulce',
    subtitle: '#F2D2C9',
    fill: '#F2D2C9',
    shade: '#E4BCB1',
    stitch: '#CFA094',
    innerEar: '#E2AEA2',
  },
  menta: {
    label: 'Verde Menta',
    subtitle: '#C7D9C3',
    fill: '#C7D9C3',
    shade: '#B1C9AC',
    stitch: '#95B08F',
    innerEar: '#D7E5D3',
  },
  celeste: {
    label: 'Celeste Ovillo',
    subtitle: '#DCE5EB',
    fill: '#DCE5EB',
    shade: '#C6D4DE',
    stitch: '#A8BBC9',
    innerEar: '#E8EFF4',
  },
  lavanda: {
    label: 'Lavanda Suave',
    subtitle: '#E6DDF0',
    fill: '#E6DDF0',
    shade: '#D4C6E3',
    stitch: '#B9A7CE',
    innerEar: '#F1EAF8',
  },
  durazno: {
    label: 'Durazno Tibio',
    subtitle: '#F8DFC8',
    fill: '#F8DFC8',
    shade: '#EBC8A9',
    stitch: '#D4AC8A',
    innerEar: '#FCEBDF',
  },
};

export const YARN_PALETTES: Record<
  YarnColorId,
  { label: string; fill: string; highlight: string; shadow: string }
> = {
  mauve: {
    label: 'Rosa Mauve',
    fill: '#DF959E',
    highlight: '#F3BFC5',
    shadow: '#C2747E',
  },
  terracota: {
    label: 'Terracota',
    fill: '#D99B82',
    highlight: '#ECC0AE',
    shadow: '#BA7C63',
  },
  salvia: {
    label: 'Verde Salvia',
    fill: '#90A980',
    highlight: '#B4C9A7',
    shadow: '#6F8960',
  },
  celeste: {
    label: 'Celeste Cielo',
    fill: '#93B7CE',
    highlight: '#B9D4E5',
    shadow: '#7198B1',
  },
  mostaza: {
    label: 'Miel Mostaza',
    fill: '#E4BD6C',
    highlight: '#F3D79B',
    shadow: '#C49B4B',
  },
  lavanda: {
    label: 'Lavanda',
    fill: '#B79FD3',
    highlight: '#D3C2E7',
    shadow: '#967BB5',
  },
  crudo: {
    label: 'Lana Natural',
    fill: '#E6D8C5',
    highlight: '#F5ECE0',
    shadow: '#C7B59E',
  },
};

export const BG_PALETTES: Record<
  BgColorId,
  { label: string; fill: string; ring: string }
> = {
  peony: { label: 'Peonía', fill: '#F2D5D7', ring: '#E8BFC2' },
  mist: { label: 'Crema Mist', fill: '#EFEAE2', ring: '#E1D9CC' },
  menta: { label: 'Salvia Claro', fill: '#D8E7D3', ring: '#C1D7BA' },
  celeste: { label: 'Cielo Pastel', fill: '#DCE8F0', ring: '#C2D6E4' },
  lavanda: { label: 'Lavanda', fill: '#E9E1F4', ring: '#D5C7E8' },
  durazno: { label: 'Durazno', fill: '#F7E1D3', ring: '#E9C9B6' },
  pino_navidad: { label: 'Pino Navideño 🎄', fill: '#C8DEC9', ring: '#A9C6AB' },
  ninguno: { label: 'Transparente', fill: 'transparent', ring: '#E5DDD5' },
};

export const EAR_OPTIONS: Array<{ id: EarStyleId; label: string; hint: string }> = [
  { id: 'oveja', label: 'Ovejita', hint: 'Clásicas caídas' },
  { id: 'osito', label: 'Osito', hint: 'Redonditas' },
  { id: 'conejo', label: 'Conejito', hint: 'Largas y tiernas' },
  { id: 'gatito', label: 'Gatito', hint: 'En puntita' },
];

export const EXPRESSION_OPTIONS: Array<{ id: ExpressionId; label: string; emoji: string }> = [
  { id: 'feliz', label: 'Tierna', emoji: '😊' },
  { id: 'concentrada', label: 'Enfocada', emoji: '🧶' },
  { id: 'celebrando', label: 'Celebrando', emoji: '🥳' },
  { id: 'sorprendida', label: 'Curiosa', emoji: '😮' },
  { id: 'guino', label: 'Guiño', emoji: '😉' },
  { id: 'enamorada', label: 'Enamorada', emoji: '🥰' },
];

export const GLASSES_OPTIONS: Array<{ id: GlassesId; label: string }> = [
  { id: 'ninguno', label: 'Sin lentes' },
  { id: 'redondos', label: 'Redondos' },
  { id: 'corazon', label: 'Corazón' },
  { id: 'sol', label: 'De sol pastel' },
];

export const HEADWEAR_OPTIONS: Array<{ id: HeadwearId; label: string }> = [
  { id: 'brote', label: 'Brote crochet' },
  { id: 'gorro_navidad', label: 'Gorro Navidad 🎅' },
  { id: 'cuernos_reno', label: 'Vincha reno 🦌' },
  { id: 'gorro_invierno', label: 'Gorro invierno' },
  { id: 'gorro_fiesta', label: 'Gorro fiesta' },
  { id: 'mono_cabeza', label: 'Moñito lana' },
  { id: 'flor', label: 'Flor tejida' },
  { id: 'corona', label: 'Coronita' },
  { id: 'boina', label: 'Boina artista' },
  { id: 'ninguno', label: 'Despeinado' },
];

export const OUTFIT_OPTIONS: Array<{ id: OutfitId; label: string }> = [
  { id: 'ninguna', label: 'Al natural' },
  { id: 'sweater_navidad', label: 'Sweater Navidad 🎄' },
  { id: 'capa_navidad', label: 'Capita navideña ❄️' },
  { id: 'delantal', label: 'Delantal artesana' },
  { id: 'bufanda', label: 'Bufanda tejida' },
  { id: 'cinta_metrica', label: 'Cinta métrica' },
  { id: 'mono', label: 'Moño coqueto' },
  { id: 'sweater', label: 'Sweater tejido' },
];

export const TOOL_OPTIONS: Array<{ id: ToolId; label: string }> = [
  { id: 'aguja_ovillo', label: 'Aguja + ovillo' },
  { id: 'regalito', label: 'Regalito 🎁' },
  { id: 'baston_caramelo', label: 'Bastón dulce 🍬' },
  { id: 'tejiendo', label: 'Tejiendo' },
  { id: 'cartel_pedido', label: 'Cartel ¡Listo!' },
  { id: 'lupa', label: 'Lupa curiosa' },
  { id: 'mate_cafe', label: 'Cafecito' },
  { id: 'corazon_tejido', label: 'Corazón tejido' },
  { id: 'ninguna', label: 'Manitas libres' },
];

export const EFFECT_OPTIONS: Array<{ id: EffectId; label: string }> = [
  { id: 'ninguno', label: 'Limpio' },
  { id: 'nieve', label: 'Copitos nieve ❄️' },
  { id: 'luces_navidad', label: 'Lucitas Navidad ✨' },
  { id: 'confeti', label: 'Confeti' },
  { id: 'alerta', label: '¡Atención!' },
  { id: 'corazones', label: 'Corazoncitos' },
  { id: 'brillitos', label: 'Brillitos' },
];

// ── 6 Presets oficiales de la Guía de Diseño ─────────────────────────────
export const OFFICIAL_PRESETS: AvatarPreset[] = [
  {
    id: 'base',
    name: 'Base / Neutro',
    description: 'El Hilito clásico con brote, aguja y ovillo',
    avatar: { ...DEFAULT_AVATAR_CONFIG },
  },
  {
    id: 'tejiendo',
    name: 'Tejiendo',
    description: 'Lentes redondos y full concentración con el ovillo',
    avatar: {
      woolColor: 'crudo',
      yarnColor: 'mauve',
      bgColor: 'peony',
      ears: 'oveja',
      expression: 'concentrada',
      glasses: 'redondos',
      headwear: 'brote',
      outfit: 'ninguna',
      tool: 'tejiendo',
      effect: 'ninguno',
    },
  },
  {
    id: 'celebrando',
    name: 'Celebrando / Listo',
    description: 'Gorrito de fiesta, confeti y pedido terminado',
    avatar: {
      woolColor: 'crudo',
      yarnColor: 'mauve',
      bgColor: 'durazno',
      ears: 'oveja',
      expression: 'celebrando',
      glasses: 'ninguno',
      headwear: 'gorro_fiesta',
      outfit: 'ninguna',
      tool: 'cartel_pedido',
      effect: 'confeti',
    },
  },
  {
    id: 'trabajando',
    name: 'En Proceso',
    description: 'Delantal de artesana listo para crear magia',
    avatar: {
      woolColor: 'crudo',
      yarnColor: 'terracota',
      bgColor: 'mist',
      ears: 'oveja',
      expression: 'feliz',
      glasses: 'ninguno',
      headwear: 'brote',
      outfit: 'delantal',
      tool: 'ninguna',
      effect: 'brillitos',
    },
  },
  {
    id: 'invierno',
    name: 'Modo Invierno',
    description: 'Gorro tejido y bufanda bien abrigadito',
    avatar: {
      woolColor: 'crudo',
      yarnColor: 'salvia',
      bgColor: 'menta',
      ears: 'oveja',
      expression: 'feliz',
      glasses: 'ninguno',
      headwear: 'gorro_invierno',
      outfit: 'bufanda',
      tool: 'mate_cafe',
      effect: 'ninguno',
    },
  },
  {
    id: 'atencion',
    name: 'Atención / Detective',
    description: 'Con lupa y alerta para revisar cada detalle',
    avatar: {
      woolColor: 'crudo',
      yarnColor: 'terracota',
      bgColor: 'celeste',
      ears: 'oveja',
      expression: 'sorprendida',
      glasses: 'ninguno',
      headwear: 'brote',
      outfit: 'ninguna',
      tool: 'lupa',
      effect: 'alerta',
    },
  },
  {
    id: 'navidad',
    name: 'Navidad Artesanal 🎄',
    description: 'Gorrito navideño, sweater tejido, regalito y nieve',
    avatar: {
      woolColor: 'crudo',
      yarnColor: 'mauve',
      bgColor: 'pino_navidad',
      ears: 'oveja',
      expression: 'celebrando',
      glasses: 'ninguno',
      headwear: 'gorro_navidad',
      outfit: 'sweater_navidad',
      tool: 'regalito',
      effect: 'nieve',
    },
  },
  {
    id: 'reno_navidad',
    name: 'Reno Festivo 🦌',
    description: 'Vincha de reno, capita con cascabel, bastón y lucitas',
    avatar: {
      woolColor: 'crudo',
      yarnColor: 'salvia',
      bgColor: 'peony',
      ears: 'oveja',
      expression: 'feliz',
      glasses: 'ninguno',
      headwear: 'cuernos_reno',
      outfit: 'capa_navidad',
      tool: 'baston_caramelo',
      effect: 'luces_navidad',
    },
  },
];

export const STATUS_SUGGESTIONS = [
  'Tejiendo',
  'En modo Navidad 🎄',
  'Tejiendo regalitos 🎁',
  'Armando pedidos',
  'En modo feria',
  'Tomando un cafecito',
  'Inspirada ✨',
  'Descansando',
];

export const HILITO_PET_LINES = [
  '¡Me encantó este look, Guada! 💕',
  '¡A tejer se ha dicho! 🧶',
  '¡Qué fachero quedé! ✨',
  '¡Más mimos porfa! 🥺',
  '¡Listo para la próxima feria! 🎪',
  '¡Cada vuelta sale más linda! 🌿',
  '¡Hoy rompemos récords de pedidos! 💪',
  '¡Mirá qué suavidad esta lana! ☁️',
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateRandomAvatar(): AvatarConfig {
  return {
    woolColor: pickRandom(Object.keys(WOOL_PALETTES) as WoolColorId[]),
    yarnColor: pickRandom(Object.keys(YARN_PALETTES) as YarnColorId[]),
    bgColor: pickRandom(['peony', 'mist', 'menta', 'celeste', 'lavanda', 'durazno', 'pino_navidad'] as BgColorId[]),
    ears: pickRandom(EAR_OPTIONS).id,
    expression: pickRandom(EXPRESSION_OPTIONS).id,
    glasses: pickRandom(GLASSES_OPTIONS).id,
    headwear: pickRandom(HEADWEAR_OPTIONS).id,
    outfit: pickRandom(OUTFIT_OPTIONS).id,
    tool: pickRandom(TOOL_OPTIONS).id,
    effect: pickRandom(EFFECT_OPTIONS).id,
  };
}
