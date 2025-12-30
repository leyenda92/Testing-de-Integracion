const { Product } = require('../../src/models');

module.exports.createProduct = (attrs = {}) => {
  return Product.create({
    name: attrs.name || 'Product',
    price: attrs.price || 100,
    stock: attrs.stock || 10
  });
};
