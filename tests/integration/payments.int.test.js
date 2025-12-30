const request = require('supertest');
const app = require('../../src/app');
const { createUser } = require('../factories/user.factory');
const { createOrder } = require('../factories/order.factory');

describe('Payments Integration', () => {
  it('paga una orden', async () => {
    const user = await createUser();
    const order = await createOrder({ userId: user.id });

    const res = await request(app)
      .post('/payments')
      .set('Authorization', 'Bearer test')
      .send({ orderId: order.id, amount: 100 });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('SUCCESS');
  });
});
