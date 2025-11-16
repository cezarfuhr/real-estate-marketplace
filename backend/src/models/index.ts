import User from './User';
import Property from './Property';
import PropertyImage from './PropertyImage';
import Favorite from './Favorite';
import Visit from './Visit';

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

// Favorites
User.hasMany(Favorite, {
  foreignKey: 'userId',
  as: 'favorites'
});

Favorite.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

Property.hasMany(Favorite, {
  foreignKey: 'propertyId',
  as: 'favorites'
});

Favorite.belongsTo(Property, {
  foreignKey: 'propertyId',
  as: 'property'
});

// Visits
User.hasMany(Visit, {
  foreignKey: 'userId',
  as: 'visits'
});

Visit.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

Property.hasMany(Visit, {
  foreignKey: 'propertyId',
  as: 'visits'
});

Visit.belongsTo(Property, {
  foreignKey: 'propertyId',
  as: 'property'
});

export {
  User,
  Property,
  PropertyImage,
  Favorite,
  Visit
};
