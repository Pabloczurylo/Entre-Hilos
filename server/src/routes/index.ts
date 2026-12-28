import { Router } from 'express';
import authRoutes from './auth.routes';
import catalogRoutes from './catalog.routes';
import quoteRoutes from './quote.routes';
import orderRoutes from './order.routes';
import fastSaleRoutes from './fastSale.routes';
import financeRoutes from './finance.routes';
import priceListRoutes from './priceList.routes';
import avatarRoutes from './avatar.routes';
import { requireAuth } from '../middlewares/requireAuth';

const router = Router();

// Public endpoints
router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
router.use('/auth', authRoutes);

// All business endpoints require a valid authenticated session
router.use(requireAuth);

router.use('/catalog', catalogRoutes);
router.use('/quotes', quoteRoutes);
router.use('/orders', orderRoutes);
router.use('/fast-sales', fastSaleRoutes);
router.use('/finances', financeRoutes);
router.use('/price-list', priceListRoutes);
router.use('/avatar', avatarRoutes);

export default router;
