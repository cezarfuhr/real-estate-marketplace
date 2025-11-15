import User from './User';
import Property from './Property';
import PropertyImage from './PropertyImage';

// Relacionamentos
User.hasMany(Property, {
  foreignKey: 'userId',
  as: 'properties'
});

Property.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

Property.hasMany(PropertyImage, {
  foreignKey: 'propertyId',
  as: 'images'
});

PropertyImage.belongsTo(Property, {
  foreignKey: 'propertyId',
  as: 'property'
});

export {
  User,
  Property,
  PropertyImage
};
