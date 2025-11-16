import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface PropertyImageAttributes {
  id: string;
  propertyId: string;
  url: string;
  s3Key?: string;
  isPrimary: boolean;
  orderIndex: number;
  createdAt?: Date;
}

interface PropertyImageCreationAttributes extends Optional<PropertyImageAttributes, 'id' | 'isPrimary' | 'orderIndex' | 'createdAt'> {}

class PropertyImage extends Model<PropertyImageAttributes, PropertyImageCreationAttributes> implements PropertyImageAttributes {
  public id!: string;
  public propertyId!: string;
  public url!: string;
  public s3Key?: string;
  public isPrimary!: boolean;
  public orderIndex!: number;
  public readonly createdAt!: Date;
}

PropertyImage.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    propertyId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'property_id',
      references: {
        model: 'properties',
        key: 'id'
      }
    },
    url: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    s3Key: {
      type: DataTypes.STRING(500),
      allowNull: true,
      field: 's3_key'
    },
    isPrimary: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_primary'
    },
    orderIndex: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: 'order_index'
    }
  },
  {
    sequelize,
    tableName: 'property_images',
    underscored: true,
    timestamps: true,
    updatedAt: false
  }
);

export default PropertyImage;
