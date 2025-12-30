const { Payment, Order } = require('../models');

exports.pay = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.body.orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.status !== 'CREATED') {
      return res.status(400).json({ error: 'Order cannot be paid' });
    }

    const payment = await Payment.create({
      OrderId: order.id,
      amount: req.body.amount,
      status: 'SUCCESS'
    });

    order.status = 'PAID';
    await order.save();

    res.status(201).json(payment);
  } catch (err) {
    next(err);
  }
};
