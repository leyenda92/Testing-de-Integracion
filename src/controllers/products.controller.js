const { Product } = require('../models');

exports.create = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

exports.list = async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
};
