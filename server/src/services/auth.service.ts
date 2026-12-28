import { OAuth2Client } from 'google-auth-library';
import jwt, { SignOptions } from 'jsonwebtoken';
import { ENV } from '../config/env';
import { AppError } from '../middlewares/errorHandler';

export interface AuthUser {
  sub: string;
  email: string;
  name: string;
  picture?: string;
}

export interface AuthSessionResult {
  token: string;
  user: AuthUser;
}

const googleClient = new OAuth2Client();

export class AuthService {
  private ensureAuthConfigured() {
    if (!ENV.GOOGLE_CLIENT_ID) {
      throw new AppError(
        'Falta configurar GOOGLE_CLIENT_ID en las variables de entorno del servidor.',
        500
      );
    }
    if (!ENV.JWT_SECRET) {
      throw new AppError(
        'Falta configurar JWT_SECRET en las variables de entorno del servidor.',
        500
      );
    }
    if (ENV.ALLOWED_EMAILS.length === 0) {
      throw new AppError(
        'Falta configurar ALLOWED_EMAILS en el servidor para restringir el acceso.',
        500
      );
    }
  }

  async verifyGoogleAndIssueSession(credential: string): Promise<AuthSessionResult> {
    this.ensureAuthConfigured();

    let payload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: ENV.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch {
      throw new AppError('No pudimos validar tu cuenta de Google. Intentá nuevamente.', 401);
    }

    if (!payload || !payload.email || !payload.email_verified || !payload.sub) {
      throw new AppError('Tu cuenta de Google debe tener un correo verificado.', 401);
    }

    const normalizedEmail = payload.email.trim().toLowerCase();
    if (!ENV.ALLOWED_EMAILS.includes(normalizedEmail)) {
      throw new AppError(
        'Esta cuenta de Google no tiene permiso para ingresar a Entre Hilos.',
        403
      );
    }

    const user: AuthUser = {
      sub: payload.sub,
      email: normalizedEmail,
      name: payload.name || 'Guada',
      picture: payload.picture,
    };

    const signOptions: SignOptions = {
      expiresIn: ENV.JWT_EXPIRES_IN as SignOptions['expiresIn'],
    };

    const token = jwt.sign(user, ENV.JWT_SECRET, signOptions);

    return { token, user };
  }

  verifySessionToken(token: string): AuthUser {
    this.ensureAuthConfigured();

    let decoded: jwt.JwtPayload | string;
    try {
      decoded = jwt.verify(token, ENV.JWT_SECRET);
    } catch {
      throw new AppError('Tu sesión expiró. Iniciá sesión nuevamente con Google.', 401);
    }

    if (typeof decoded === 'string' || !decoded.email || !decoded.sub) {
      throw new AppError('Sesión inválida. Iniciá sesión nuevamente.', 401);
    }

    const normalizedEmail = String(decoded.email).trim().toLowerCase();
    if (!ENV.ALLOWED_EMAILS.includes(normalizedEmail)) {
      throw new AppError('Esta cuenta ya no tiene permiso para acceder.', 403);
    }

    return {
      sub: String(decoded.sub),
      email: normalizedEmail,
      name: typeof decoded.name === 'string' ? decoded.name : 'Guada',
      picture: typeof decoded.picture === 'string' ? decoded.picture : undefined,
    };
  }
}

export const authService = new AuthService();
