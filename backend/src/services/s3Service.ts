import AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

// Configurar AWS S3
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION || 'us-east-1'
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET || 'real-estate-images';

export interface UploadResult {
  url: string;
  key: string;
}

/**
 * Upload de arquivo para S3
 */
export const uploadToS3 = async (
  file: Express.Multer.File,
  folder: string = 'properties'
): Promise<UploadResult> => {
  const fileExtension = file.originalname.split('.').pop();
  const key = `${folder}/${uuidv4()}.${fileExtension}`;

  const params: AWS.S3.PutObjectRequest = {
    Bucket: BUCKET_NAME,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: 'public-read'
  };

  try {
    const result = await s3.upload(params).promise();
    return {
      url: result.Location,
      key: result.Key
    };
  } catch (error) {
    console.error('Error uploading to S3:', error);
    throw new Error('Failed to upload image');
  }
};

/**
 * Upload múltiplo de arquivos
 */
export const uploadMultipleToS3 = async (
  files: Express.Multer.File[],
  folder: string = 'properties'
): Promise<UploadResult[]> => {
  const uploadPromises = files.map(file => uploadToS3(file, folder));
  return Promise.all(uploadPromises);
};

/**
 * Deletar arquivo do S3
 */
export const deleteFromS3 = async (key: string): Promise<void> => {
  const params: AWS.S3.DeleteObjectRequest = {
    Bucket: BUCKET_NAME,
    Key: key
  };

  try {
    await s3.deleteObject(params).promise();
  } catch (error) {
    console.error('Error deleting from S3:', error);
    throw new Error('Failed to delete image');
  }
};

/**
 * Deletar múltiplos arquivos
 */
export const deleteMultipleFromS3 = async (keys: string[]): Promise<void> => {
  const deletePromises = keys.map(key => deleteFromS3(key));
  await Promise.all(deletePromises);
};
