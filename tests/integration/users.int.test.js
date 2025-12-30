const request = require('supertest');
const app = require('../../src/app');

describe('Users API', () => {
  it('crea un usuario', async () => {
    const res = await request(app)
      .post('/users')
      .send({ email: 'user@test.com', role: 'USER' });

    expect(res.status).toBe(201);
    expect(res.body.email).toBe('user@test.com');
  });
});
