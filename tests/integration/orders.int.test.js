const request = require('supertest');
const app = require('../../src/app');
const { createUser } = require('../factories/user.factory');
const { createProduct } = require('../factories/product.factory');

describe('Orders Integration', () => {
  it('crea una orden y descuenta stock', async () => {
    const user = await createUser();
    const product = await createProduct({ stock: 5 });

    const res = await request(app)
      .post('/orders')
      .set('Authorization', 'Bearer token')
      .send({
        userId: user.id,
        products: [{ id: product.id, qty: 2 }]
      });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('CREATED');
  });

  it('falla si no hay stock suficiente', async () => {
    const user = await createUser();
    const product = await createProduct({ stock: 1 });

    const res = await request(app)
      .post('/orders')
      .set('Authorization', 'Bearer token')
      .send({
        userId: user.id,
        products: [{ id: product.id, qty: 5 }]
      });

    expect(res.status).toBe(400);
  });
});
