import { Router } from 'express';
import {
  scheduleVisit,
  getUserVisits,
  getPropertyVisits,
  updateVisitStatus,
  cancelVisit,
  getAvailableSlots
} from '../controllers/visitController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

/**
 * @route   POST /api/visits
 * @desc    Agendar nova visita
 * @access  Private
 */
router.post('/', authenticateToken, scheduleVisit);

/**
 * @route   GET /api/visits
 * @desc    Listar visitas do usuário
 * @access  Private
 */
router.get('/', authenticateToken, getUserVisits);

/**
 * @route   GET /api/visits/property/:propertyId
 * @desc    Listar visitas de um imóvel (proprietário)
 * @access  Private
 */
router.get('/property/:propertyId', authenticateToken, getPropertyVisits);

/**
 * @route   GET /api/visits/available/:propertyId
 * @desc    Obter horários disponíveis
 * @access  Public
 */
router.get('/available/:propertyId', getAvailableSlots);

/**
 * @route   PATCH /api/visits/:id/status
 * @desc    Atualizar status da visita
 * @access  Private
 */
router.patch('/:id/status', authenticateToken, updateVisitStatus);

/**
 * @route   DELETE /api/visits/:id
 * @desc    Cancelar visita
 * @access  Private
 */
router.delete('/:id', authenticateToken, cancelVisit);

export default router;
