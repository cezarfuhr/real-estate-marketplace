import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface FavoriteAttributes {
  id: string;
  userId: string;
  propertyId: string;
  createdAt?: Date;
}

interface FavoriteCreationAttributes extends Optional<FavoriteAttributes, 'id' | 'createdAt'> {}

class Favorite extends Model<FavoriteAttributes, FavoriteCreationAttributes> implements FavoriteAttributes {
  public id!: string;
  public userId!: string;
  public propertyId!: string;
  public readonly createdAt!: Date;
}

Favorite.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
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
    propertyId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'property_id',
      references: {
        model: 'properties',
        key: 'id'
      }
    }
  },
  {
    sequelize,
    tableName: 'favorites',
    underscored: true,
    timestamps: true,
    updatedAt: false
  }
);

export default Favorite;
