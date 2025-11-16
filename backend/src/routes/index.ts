import { Router } from 'express';
import authRoutes from './authRoutes';
import propertyRoutes from './propertyRoutes';
import imageRoutes from './imageRoutes';
import favoriteRoutes from './favoriteRoutes';
import visitRoutes from './visitRoutes';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'real-estate-backend'
  });
});

// Rotas
router.use('/auth', authRoutes);
router.use('/properties', propertyRoutes);
router.use('/images', imageRoutes);
router.use('/favorites', favoriteRoutes);
router.use('/visits', visitRoutes);

export default router;
