const { Order } = require('../../src/models');

module.exports.createOrder = (attrs = {}) => {
  return Order.create({
    UserId: attrs.userId,
    status: attrs.status || 'CREATED'
  });
};
