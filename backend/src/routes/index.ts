import { Router } from 'express';
import authRoutes from './authRoutes';
import propertyRoutes from './propertyRoutes';
import imageRoutes from './imageRoutes';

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

export default router;
