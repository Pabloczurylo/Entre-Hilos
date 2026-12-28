import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authService } from '../services/auth.service';
import { AuthenticatedRequest } from '../middlewares/requireAuth';

const googleLoginSchema = z.object({
  credential: z.string().min(10, 'Token de Google inválido'),
});

export class AuthController {
  async loginWithGoogle(req: Request, res: Response, next: NextFunction) {
    try {
      const { credential } = googleLoginSchema.parse(req.body);
      const session = await authService.verifyGoogleAndIssueSession(credential);
      res.json({
        success: true,
        data: session,
        message: 'Inicio de sesión exitoso',
      });
    } catch (error) {
      next(error);
    }
  }

  async me(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      res.json({
        success: true,
        data: { user: req.user },
      });
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController();
