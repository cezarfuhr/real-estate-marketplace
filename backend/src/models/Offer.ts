import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface OfferAttributes {
  id: string;
  propertyId: string;
  userId: string;
  amount: number;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'counter';
  createdAt?: Date;
  updatedAt?: Date;
}

interface OfferCreationAttributes extends Optional<OfferAttributes, 'id' | 'status' | 'createdAt' | 'updatedAt'> {}

class Offer extends Model<OfferAttributes, OfferCreationAttributes> implements OfferAttributes {
  public id!: string;
  public propertyId!: string;
  public userId!: string;
  public amount!: number;
  public message?: string;
  public status!: 'pending' | 'accepted' | 'rejected' | 'counter';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Offer.init(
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
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'user_id',
      references: {
        model: 'users',
        key: 'id'
      }
    },
    amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes.STRING(50),
      defaultValue: 'pending'
    }
  },
  {
    sequelize,
    tableName: 'offers',
    underscored: true
  }
);

export default Offer;
