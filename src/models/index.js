const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const User = require('./User')(sequelize, Sequelize.DataTypes);
const Product = require('./Product')(sequelize, Sequelize.DataTypes);
const Order = require('./Order')(sequelize, Sequelize.DataTypes);
const Payment = require('./Payment')(sequelize, Sequelize.DataTypes);

const models = { User, Product, Order, Payment };

Object.values(models).forEach(model => {
  if (model.associate) model.associate(models);
});

module.exports = {
  sequelize,
  Sequelize,
  ...models
};
