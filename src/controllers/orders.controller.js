const orderService = require('../services/order.service');

exports.create = async (req, res, next) => {
  try {
    const order = await orderService.createOrder(
      req.user.id,
      req.body.products
    );

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};
