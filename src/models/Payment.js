module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define('Payment', {
    amount: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'SUCCESS', 'FAILED'),
      allowNull: false
    }
  });

  Payment.associate = models => {
    Payment.belongsTo(models.Order, { foreignKey: { allowNull: false } });
  };

  return Payment;
};
