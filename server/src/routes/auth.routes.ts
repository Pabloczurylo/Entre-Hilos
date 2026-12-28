import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { requireAuth } from '../middlewares/requireAuth';

const router = Router();

router.post('/google', (req, res, next) => authController.loginWithGoogle(req, res, next));
router.get('/me', requireAuth, (req, res, next) => authController.me(req, res, next));

export default router;
