import { Response } from 'express';
import { Visit, Property, User } from '../models';
import { AuthRequest } from '../types';
import { Op } from 'sequelize';

/**
 * Agendar nova visita
 */
export const scheduleVisit = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { propertyId, scheduledDate, notes } = req.body;

    // Verificar se o imóvel existe
    const property = await Property.findByPk(propertyId);
    if (!property) {
      res.status(404).json({ message: 'Property not found' });
      return;
    }

    // Verificar se a data é futura
    if (new Date(scheduledDate) <= new Date()) {
      res.status(400).json({ message: 'Scheduled date must be in the future' });
      return;
    }

    // Criar agendamento
    const visit = await Visit.create({
      userId,
      propertyId,
      scheduledDate: new Date(scheduledDate),
      notes
    });

    res.status(201).json({
      message: 'Visit scheduled successfully',
      visit
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error scheduling visit', error: error.message });
  }
};

/**
 * Listar visitas do usuário
 */
export const getUserVisits = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { status } = req.query;

    const where: any = { userId };
    if (status) {
      where.status = status;
    }

    const visits = await Visit.findAll({
      where,
      include: [
        {
          model: Property,
          as: 'property',
          include: ['images']
        }
      ],
      order: [['scheduledDate', 'ASC']]
    });

    res.json({ visits });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching visits', error: error.message });
  }
};

/**
 * Listar visitas de um imóvel (para o proprietário)
 */
export const getPropertyVisits = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;
    const userId = req.user!.id;

    // Verificar se o usuário é o dono do imóvel
    const property = await Property.findByPk(propertyId);
    if (!property) {
      res.status(404).json({ message: 'Property not found' });
      return;
    }

    if (property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    const visits = await Visit.findAll({
      where: { propertyId },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email', 'phone']
        }
      ],
      order: [['scheduledDate', 'ASC']]
    });

    res.json({ visits });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching property visits', error: error.message });
  }
};

/**
 * Atualizar status da visita
 */
export const updateVisitStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user!.id;

    const visit = await Visit.findByPk(id, {
      include: [{ model: Property, as: 'property' }]
    });

    if (!visit) {
      res.status(404).json({ message: 'Visit not found' });
      return;
    }

    const property = visit.property as any;

    // Verificar permissão: usuário que agendou ou dono do imóvel
    if (visit.userId !== userId && property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    await visit.update({ status });

    res.json({
      message: 'Visit status updated',
      visit
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating visit', error: error.message });
  }
};

/**
 * Cancelar visita
 */
export const cancelVisit = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const visit = await Visit.findByPk(id, {
      include: [{ model: Property, as: 'property' }]
    });

    if (!visit) {
      res.status(404).json({ message: 'Visit not found' });
      return;
    }

    const property = visit.property as any;

    // Verificar permissão
    if (visit.userId !== userId && property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    await visit.update({ status: 'cancelled' });

    res.json({ message: 'Visit cancelled successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error cancelling visit', error: error.message });
  }
};

/**
 * Obter horários disponíveis para agendamento
 */
export const getAvailableSlots = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;
    const { date } = req.query;

    if (!date) {
      res.status(400).json({ message: 'Date is required' });
      return;
    }

    const selectedDate = new Date(date as string);
    const startOfDay = new Date(selectedDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(selectedDate.setHours(23, 59, 59, 999));

    // Buscar visitas já agendadas para o dia
    const scheduledVisits = await Visit.findAll({
      where: {
        propertyId,
        scheduledDate: {
          [Op.between]: [startOfDay, endOfDay]
        },
        status: {
          [Op.in]: ['pending', 'confirmed']
        }
      }
    });

    // Gerar slots de horário (9h às 18h, intervalos de 1h)
    const allSlots = [];
    for (let hour = 9; hour <= 18; hour++) {
      const slotDate = new Date(startOfDay);
      slotDate.setHours(hour, 0, 0, 0);
      allSlots.push(slotDate.toISOString());
    }

    // Remover slots já ocupados
    const occupiedSlots = scheduledVisits.map(v => v.scheduledDate.toISOString());
    const availableSlots = allSlots.filter(slot => !occupiedSlots.includes(slot));

    res.json({ availableSlots });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching available slots', error: error.message });
  }
};
