import { Request, Response, NextFunction } from 'express';
import { avatarService } from '../services/avatar.service';

export class AvatarController {
  async get(_req: Request, res: Response, next: NextFunction) {
    try {
      const state = await avatarService.getState();
      res.json({ success: true, data: state });
    } catch (error) {
      next(error);
    }
  }

  async save(req: Request, res: Response, next: NextFunction) {
    try {
      const state = await avatarService.saveState(req.body);
      res.json({ success: true, data: state, message: 'Avatar guardado correctamente' });
    } catch (error) {
      next(error);
    }
  }
}

export const avatarController = new AvatarController();
