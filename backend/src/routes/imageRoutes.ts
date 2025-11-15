import { Router } from 'express';
import { uploadImages, deleteImage, setPrimaryImage } from '../controllers/imageController';
import { authenticateToken } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

/**
 * @route   POST /api/images/:propertyId
 * @desc    Upload de imagens para uma propriedade
 * @access  Private
 */
router.post(
  '/:propertyId',
  authenticateToken,
  upload.array('images', 10),
  uploadImages
);

/**
 * @route   DELETE /api/images/:imageId
 * @desc    Deletar imagem
 * @access  Private
 */
router.delete('/:imageId', authenticateToken, deleteImage);

/**
 * @route   PATCH /api/images/:imageId/primary
 * @desc    Definir imagem como principal
 * @access  Private
 */
router.patch('/:imageId/primary', authenticateToken, setPrimaryImage);

export default router;
