import { Response } from 'express';
import { PropertyImage, Property } from '../models';
import { AuthRequest } from '../types';
import { uploadMultipleToS3, deleteFromS3 } from '../services/s3Service';

/**
 * Upload de imagens para uma propriedade
 */
export const uploadImages = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;
    const userId = req.user!.id;
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      res.status(400).json({ message: 'No files uploaded' });
      return;
    }

    // Verificar se a propriedade existe e pertence ao usuário
    const property = await Property.findByPk(propertyId);

    if (!property) {
      res.status(404).json({ message: 'Property not found' });
      return;
    }

    if (property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    // Upload para S3
    const uploadResults = await uploadMultipleToS3(files, `properties/${propertyId}`);

    // Obter o maior orderIndex atual
    const lastImage = await PropertyImage.findOne({
      where: { propertyId },
      order: [['orderIndex', 'DESC']]
    });

    let currentIndex = lastImage ? lastImage.orderIndex + 1 : 0;

    // Criar registros no banco
    const imageRecords = await Promise.all(
      uploadResults.map((result, index) =>
        PropertyImage.create({
          propertyId,
          url: result.url,
          s3Key: result.key,
          orderIndex: currentIndex + index,
          isPrimary: false
        })
      )
    );

    res.status(201).json({
      message: 'Images uploaded successfully',
      images: imageRecords
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error uploading images', error: error.message });
  }
};

/**
 * Deletar imagem de uma propriedade
 */
export const deleteImage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { imageId } = req.params;
    const userId = req.user!.id;

    const image = await PropertyImage.findByPk(imageId, {
      include: [{ model: Property, as: 'property' }]
    });

    if (!image) {
      res.status(404).json({ message: 'Image not found' });
      return;
    }

    const property = image.property as any;

    // Verificar se o usuário é o dono da propriedade
    if (property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    // Deletar do S3 se tiver a chave
    if (image.s3Key) {
      await deleteFromS3(image.s3Key);
    }

    // Deletar do banco
    await image.destroy();

    res.json({ message: 'Image deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting image', error: error.message });
  }
};

/**
 * Definir imagem principal
 */
export const setPrimaryImage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { imageId } = req.params;
    const userId = req.user!.id;

    const image = await PropertyImage.findByPk(imageId, {
      include: [{ model: Property, as: 'property' }]
    });

    if (!image) {
      res.status(404).json({ message: 'Image not found' });
      return;
    }

    const property = image.property as any;

    // Verificar se o usuário é o dono da propriedade
    if (property.userId !== userId) {
      res.status(403).json({ message: 'Not authorized' });
      return;
    }

    // Remover flag isPrimary de todas as outras imagens
    await PropertyImage.update(
      { isPrimary: false },
      { where: { propertyId: image.propertyId } }
    );

    // Definir esta como principal
    await image.update({ isPrimary: true });

    res.json({
      message: 'Primary image set successfully',
      image
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error setting primary image', error: error.message });
  }
};
