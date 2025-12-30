const { sequelize, Order, Product } = require('../models');

module.exports.createOrder = async (userId, products) => {
  return sequelize.transaction(async t => {
    const order = await Order.create(
      { UserId: userId, status: 'CREATED' },
      { transaction: t }
    );

    for (const item of products) {
      const product = await Product.findByPk(item.id, { transaction: t });
      if (product.stock < item.qty) {
        throw new Error('Insufficient stock');
      }
      product.stock -= item.qty;
      await product.save({ transaction: t });
      await order.addProduct(product, { transaction: t });
    }

    return order;
  });
};
