const request = require('supertest');
const app = require('../../src/app');

describe('Products API', () => {
  it('crea y lista productos', async () => {
    await request(app)
      .post('/products')
      .send({ name: 'Test', price: 100, stock: 5 });

    const res = await request(app).get('/products');
    expect(res.body.length).toBe(1);
  });
});
