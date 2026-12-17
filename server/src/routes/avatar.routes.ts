import { Router } from 'express';
import { avatarController } from '../controllers/avatar.controller';

const router = Router();

router.get('/', (req, res, next) => avatarController.get(req, res, next));
router.put('/', (req, res, next) => avatarController.save(req, res, next));

export default router;
