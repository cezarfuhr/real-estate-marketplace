import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface VisitAttributes {
  id: string;
  propertyId: string;
  userId: string;
  scheduledDate: Date;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface VisitCreationAttributes extends Optional<VisitAttributes, 'id' | 'status' | 'createdAt' | 'updatedAt'> {}

class Visit extends Model<VisitAttributes, VisitCreationAttributes> implements VisitAttributes {
  public id!: string;
  public propertyId!: string;
  public userId!: string;
  public scheduledDate!: Date;
  public status!: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  public notes?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Visit.init(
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
    scheduledDate: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'scheduled_date'
    },
    status: {
      type: DataTypes.STRING(50),
      defaultValue: 'pending',
      validate: {
        isIn: [['pending', 'confirmed', 'cancelled', 'completed']]
      }
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: 'visits',
    underscored: true
  }
);

export default Visit;
