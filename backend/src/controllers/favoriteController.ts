import { Response } from 'express';
import { Favorite, Property, PropertyImage } from '../models';
import { AuthRequest } from '../types';

/**
 * Adicionar imóvel aos favoritos
 */
export const addFavorite = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;
    const userId = req.user!.id;

    // Verificar se o imóvel existe
    const property = await Property.findByPk(propertyId);
    if (!property) {
      res.status(404).json({ message: 'Property not found' });
      return;
    }

    // Verificar se já está nos favoritos
    const existing = await Favorite.findOne({
      where: { userId, propertyId }
    });

    if (existing) {
      res.status(400).json({ message: 'Property already in favorites' });
      return;
    }

    // Adicionar aos favoritos
    const favorite = await Favorite.create({ userId, propertyId });

    res.status(201).json({
      message: 'Property added to favorites',
      favorite
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error adding favorite', error: error.message });
  }
};

/**
 * Remover imóvel dos favoritos
 */
export const removeFavorite = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;
    const userId = req.user!.id;

    const favorite = await Favorite.findOne({
      where: { userId, propertyId }
    });

    if (!favorite) {
      res.status(404).json({ message: 'Favorite not found' });
      return;
    }

    await favorite.destroy();

    res.json({ message: 'Property removed from favorites' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error removing favorite', error: error.message });
  }
};

/**
 * Listar favoritos do usuário
 */
export const getFavorites = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;

    const favorites = await Favorite.findAll({
      where: { userId },
      include: [
        {
          model: Property,
          as: 'property',
          include: [
            {
              model: PropertyImage,
              as: 'images',
              required: false
            }
          ]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({ favorites });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching favorites', error: error.message });
  }
};

/**
 * Verificar se imóvel está nos favoritos
 */
export const checkFavorite = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;
    const userId = req.user!.id;

    const favorite = await Favorite.findOne({
      where: { userId, propertyId }
    });

    res.json({ isFavorite: !!favorite });
  } catch (error: any) {
    res.status(500).json({ message: 'Error checking favorite', error: error.message });
  }
};
