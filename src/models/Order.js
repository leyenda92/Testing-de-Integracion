module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    status: {
      type: DataTypes.ENUM('CREATED', 'PAID', 'CANCELLED'),
      allowNull: false
    }
  });

  Order.associate = models => {
    Order.belongsTo(models.User, { foreignKey: { allowNull: false } });
    Order.belongsToMany(models.Product, { through: 'OrderProducts' });
    Order.hasOne(models.Payment);
  };

  return Order;
};
