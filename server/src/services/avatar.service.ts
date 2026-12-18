import { z } from 'zod';
import { prisma } from '../config/database';
import { AppError } from '../middlewares/errorHandler';

const AVATAR_CONFIG_KEY = 'hilito_avatar_state';

const avatarLookSchema = z.object({
  woolColor: z.enum(['crudo', 'rosa', 'menta', 'celeste', 'lavanda', 'durazno']),
  yarnColor: z.enum(['mauve', 'terracota', 'salvia', 'celeste', 'mostaza', 'lavanda', 'crudo']),
  bgColor: z.enum(['peony', 'mist', 'menta', 'celeste', 'lavanda', 'durazno', 'pino_navidad', 'ninguno']),
  ears: z.enum(['oveja', 'osito', 'conejo', 'gatito']),
  expression: z.enum(['feliz', 'concentrada', 'celebrando', 'sorprendida', 'guino', 'enamorada']),
  glasses: z.enum(['ninguno', 'redondos', 'corazon', 'sol']),
  headwear: z.enum([
    'brote',
    'gorro_invierno',
    'gorro_fiesta',
    'gorro_navidad',
    'cuernos_reno',
    'mono_cabeza',
    'flor',
    'corona',
    'boina',
    'ninguno',
  ]),
  outfit: z.enum([
    'ninguna',
    'delantal',
    'bufanda',
    'cinta_metrica',
    'mono',
    'sweater',
    'sweater_navidad',
    'capa_navidad',
  ]),
  tool: z.enum([
    'aguja_ovillo',
    'tejiendo',
    'cartel_pedido',
    'lupa',
    'mate_cafe',
    'corazon_tejido',
    'regalito',
    'baston_caramelo',
    'ninguna',
  ]),
  effect: z.enum(['ninguno', 'confeti', 'alerta', 'corazones', 'brillitos', 'nieve', 'luces_navidad']),
});

const savedOutfitSchema = z.object({
  id: z.string().min(1).max(64),
  name: z.string().trim().min(1).max(40),
  avatar: avatarLookSchema,
});

export const avatarStateSchema = z.object({
  avatar: avatarLookSchema,
  profile: z.object({
    displayName: z.string().trim().min(1).max(32),
    status: z.string().trim().max(40),
  }),
  wardrobe: z.array(savedOutfitSchema).max(8).default([]),
});

export type AvatarStateDTO = z.infer<typeof avatarStateSchema>;

export const DEFAULT_AVATAR_STATE: AvatarStateDTO = {
  avatar: {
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
  },
  profile: {
    displayName: 'Guada',
    status: 'Tejiendo',
  },
  wardrobe: [],
};

export class AvatarService {
  async getState(): Promise<AvatarStateDTO> {
    const config = await prisma.appConfig.findUnique({
      where: { key: AVATAR_CONFIG_KEY },
    });

    if (!config) {
      return DEFAULT_AVATAR_STATE;
    }

    try {
      const parsed = avatarStateSchema.safeParse(JSON.parse(config.value));
      if (!parsed.success) {
        return DEFAULT_AVATAR_STATE;
      }
      return parsed.data;
    } catch {
      return DEFAULT_AVATAR_STATE;
    }
  }

  async saveState(payload: unknown): Promise<AvatarStateDTO> {
    const parsed = avatarStateSchema.safeParse(payload);
    if (!parsed.success) {
      throw new AppError('Datos del avatar inválidos', 400);
    }

    const data = parsed.data;

    await prisma.appConfig.upsert({
      where: { key: AVATAR_CONFIG_KEY },
      update: {
        value: JSON.stringify(data),
        description: 'Configuración personalizada del avatar Hilito y armario de looks',
      },
      create: {
        key: AVATAR_CONFIG_KEY,
        value: JSON.stringify(data),
        description: 'Configuración personalizada del avatar Hilito y armario de looks',
      },
    });

    return data;
  }
}

export const avatarService = new AvatarService();
