import { Router } from 'express';
import {
  createProperty,
  getProperties,
  getProperty,
  updateProperty,
  deleteProperty,
  getFeaturedProperties
} from '../controllers/propertyController';
import { authenticateToken, optionalAuth } from '../middleware/auth';

const router = Router();

/**
 * @route   GET /api/properties
 * @desc    Listar propriedades com filtros
 * @access  Public
 */
router.get('/', optionalAuth, getProperties);

/**
 * @route   GET /api/properties/featured
 * @desc    Obter propriedades em destaque
 * @access  Public
 */
router.get('/featured', getFeaturedProperties);

/**
 * @route   GET /api/properties/:id
 * @desc    Obter detalhes de uma propriedade
 * @access  Public
 */
router.get('/:id', optionalAuth, getProperty);

/**
 * @route   POST /api/properties
 * @desc    Criar nova propriedade
 * @access  Private
 */
router.post('/', authenticateToken, createProperty);

/**
 * @route   PUT /api/properties/:id
 * @desc    Atualizar propriedade
 * @access  Private
 */
router.put('/:id', authenticateToken, updateProperty);

/**
 * @route   DELETE /api/properties/:id
 * @desc    Deletar propriedade
 * @access  Private
 */
router.delete('/:id', authenticateToken, deleteProperty);

export default router;
