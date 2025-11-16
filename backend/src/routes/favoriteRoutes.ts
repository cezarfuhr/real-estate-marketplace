import { Router } from 'express';
import { addFavorite, removeFavorite, getFavorites, checkFavorite } from '../controllers/favoriteController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

/**
 * @route   GET /api/favorites
 * @desc    Listar favoritos do usuário
 * @access  Private
 */
router.get('/', authenticateToken, getFavorites);

/**
 * @route   GET /api/favorites/:propertyId/check
 * @desc    Verificar se imóvel está nos favoritos
 * @access  Private
 */
router.get('/:propertyId/check', authenticateToken, checkFavorite);

/**
 * @route   POST /api/favorites/:propertyId
 * @desc    Adicionar imóvel aos favoritos
 * @access  Private
 */
router.post('/:propertyId', authenticateToken, addFavorite);

/**
 * @route   DELETE /api/favorites/:propertyId
 * @desc    Remover imóvel dos favoritos
 * @access  Private
 */
router.delete('/:propertyId', authenticateToken, removeFavorite);

export default router;
