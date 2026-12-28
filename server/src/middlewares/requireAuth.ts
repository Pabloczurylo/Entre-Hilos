import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';
import { authService, AuthUser } from '../services/auth.service';

export interface AuthenticatedRequest extends Request {
  user?: AuthUser;
}

export const requireAuth = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Tenés que iniciar sesión para acceder a Entre Hilos.', 401);
    }

    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
      throw new AppError('Token de sesión faltante.', 401);
    }

    req.user = authService.verifySessionToken(token);
    next();
  } catch (error) {
    next(error);
  }
};
