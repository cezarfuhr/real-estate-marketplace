import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface PropertyAttributes {
  id: string;
  userId: string;
  title: string;
  description?: string;
  propertyType: string;
  transactionType: string;
  price: number;
  area?: number;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  address: string;
  city: string;
  state: string;
  zipCode?: string;
  country: string;
  location?: any; // PostGIS geometry
  latitude?: number;
  longitude?: number;
  status: string;
  featured: boolean;
  virtualTourUrl?: string;
  videoUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface PropertyCreationAttributes extends Optional<PropertyAttributes, 'id' | 'status' | 'featured' | 'createdAt' | 'updatedAt'> {}

class Property extends Model<PropertyAttributes, PropertyCreationAttributes> implements PropertyAttributes {
  public id!: string;
  public userId!: string;
  public title!: string;
  public description?: string;
  public propertyType!: string;
  public transactionType!: string;
  public price!: number;
  public area?: number;
  public bedrooms?: number;
  public bathrooms?: number;
  public parkingSpaces?: number;
  public address!: string;
  public city!: string;
  public state!: string;
  public zipCode?: string;
  public country!: string;
  public location?: any;
  public latitude?: number;
  public longitude?: number;
  public status!: string;
  public featured!: boolean;
  public virtualTourUrl?: string;
  public videoUrl?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Property.init(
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
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    propertyType: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'property_type'
    },
    transactionType: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'transaction_type'
    },
    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    area: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    bedrooms: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    bathrooms: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    parkingSpaces: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'parking_spaces'
    },
    address: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    state: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    zipCode: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'zip_code'
    },
    country: {
      type: DataTypes.STRING(50),
      defaultValue: 'Brazil'
    },
    location: {
      type: DataTypes.GEOGRAPHY('POINT', 4326),
      allowNull: true
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true
    },
    status: {
      type: DataTypes.STRING(50),
      defaultValue: 'active'
    },
    featured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    virtualTourUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'virtual_tour_url'
    },
    videoUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'video_url'
    }
  },
  {
    sequelize,
    tableName: 'properties',
    underscored: true,
    hooks: {
      beforeSave: (property: Property) => {
        // Criar geometry point para PostGIS se lat/lng fornecidos
        if (property.latitude && property.longitude) {
          property.location = {
            type: 'Point',
            coordinates: [property.longitude, property.latitude],
            crs: { type: 'name', properties: { name: 'EPSG:4326' } }
          };
        }
      }
    }
  }
);

export default Property;
