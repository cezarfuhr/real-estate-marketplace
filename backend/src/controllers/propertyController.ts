import { Response } from 'express';
import { Op } from 'sequelize';
import { Property, PropertyImage, User } from '../models';
import { AuthRequest, PropertyQuery } from '../types';
import { geocodeAddress } from '../services/mapboxService';
import { sequelize } from '../config/database';

/**
 * Criar nova propriedade
 */
export const createProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const propertyData = req.body;

    // Geocodificar endereço se não tiver coordenadas
    if (!propertyData.latitude || !propertyData.longitude) {
      const fullAddress = `${propertyData.address}, ${propertyData.city}, ${propertyData.state}`;
      const geocoded = await geocodeAddress(fullAddress);

      if (geocoded) {
        propertyData.latitude = geocoded.latitude;
        propertyData.longitude = geocoded.longitude;
      }
    }

    const property = await Property.create({
      ...propertyData,
      userId
    });

    res.status(201).json({
      message: 'Property created successfully',
      property
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating property', error: error.message });
  }
};

/**
 * Listar propriedades com filtros e busca geolocalizada
 */
export const getProperties = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      page = 1,
      limit = 20,
      propertyType,
      transactionType,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      city,
      state,
      lat,
      lng,
      radius = 10,
      search
    } = req.query as any;

    const offset = (page - 1) * limit;
    const where: any = { status: 'active' };

    // Filtros básicos
    if (propertyType) where.propertyType = propertyType;
    if (transactionType) where.transactionType = transactionType;
    if (city) where.city = { [Op.iLike]: `%${city}%` };
    if (state) where.state = { [Op.iLike]: `%${state}%` };
    if (bedrooms) where.bedrooms = { [Op.gte]: parseInt(bedrooms) };
    if (bathrooms) where.bathrooms = { [Op.gte]: parseInt(bathrooms) };

    // Filtro de preço
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) where.price[Op.lte] = parseFloat(maxPrice);
    }

    // Busca por texto
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { address: { [Op.iLike]: `%${search}%` } }
      ];
    }

    let orderBy: any = [['createdAt', 'DESC']];

    // Busca geolocalizada (por proximidade)
    if (lat && lng) {
      // Usar PostGIS para busca por raio
      const radiusInMeters = parseFloat(radius) * 1000;

      const { rows, count } = await sequelize.query(
        `
        SELECT p.*,
               ST_Distance(p.location, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography) as distance
        FROM properties p
        WHERE ST_DWithin(p.location, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography, :radius)
          AND p.status = 'active'
        ORDER BY distance
        LIMIT :limit OFFSET :offset
        `,
        {
          replacements: {
            lat: parseFloat(lat),
            lng: parseFloat(lng),
            radius: radiusInMeters,
            limit: parseInt(limit),
            offset
          },
          type: 'SELECT'
        }
      ) as any;

      res.json({
        properties: rows,
        pagination: {
          total: count.length,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count.length / limit)
        }
      });
      return;
    }

    // Busca normal sem geolocalização
    const { rows: properties, count } = await Property.findAndCountAll({
      where,
      include: [
        {
          model: PropertyImage,
          as: 'images',
          required: false
        },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email', 'phone']
        }
      ],
      order: orderBy,
      limit: parseInt(limit),
      offset
    });

    res.json({
      properties,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching properties', error: error.message });
  }
};

/**
 * Obter detalhes de uma propriedade
 */
export const getProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const property = await Property.findByPk(id, {
      include: [
        {
          model: PropertyImage,
          as: 'images',
          order: [['orderIndex', 'ASC']]
        },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email', 'phone', 'avatarUrl']
        }
      ]
    });

    if (!property) {
      res.status(404).json({ message: 'Property not found' });
      return;
    }

    res.json({ property });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching property', error: error.message });
  }
};

/**
 * Atualizar propriedade
 */
export const updateProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const property = await Property.findByPk(id);

    if (!property) {
      res.status(404).json({ message: 'Property not found' });
      return;
    }

    // Verificar se o usuário é o dono
    if (property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    await property.update(req.body);

    res.json({
      message: 'Property updated successfully',
      property
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating property', error: error.message });
  }
};

/**
 * Deletar propriedade
 */
export const deleteProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const property = await Property.findByPk(id);

    if (!property) {
      res.status(404).json({ message: 'Property not found' });
      return;
    }

    // Verificar se o usuário é o dono
    if (property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    await property.destroy();

    res.json({ message: 'Property deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting property', error: error.message });
  }
};

/**
 * Obter propriedades em destaque
 */
export const getFeaturedProperties = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const properties = await Property.findAll({
      where: {
        status: 'active',
        featured: true
      },
      include: [
        {
          model: PropertyImage,
          as: 'images',
          required: false
        }
      ],
      limit: 10,
      order: [['createdAt', 'DESC']]
    });

    res.json({ properties });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching featured properties', error: error.message });
  }
};
