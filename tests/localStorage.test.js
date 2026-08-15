jest.setTimeout(30000);
const request = require('supertest');

beforeAll(() => {
  process.env.JWT_SECRET = 'local-test-secret';
  delete process.env.MONGODB_URI;
  delete process.env.USE_MEMORY_DB;
});

test('register and login work without MongoDB by using local file storage', async () => {
  const app = require('../src/app');
  const res = await request(app).post('/api/auth/register').send({
    name: 'Local User',
    email: 'local@example.com',
    password: 'pass123'
  });

  expect(res.status).toBe(200);
  expect(res.body.token).toBeDefined();
  expect(res.body.user.email).toBe('local@example.com');

  const loginRes = await request(app).post('/api/auth/login').send({
    email: 'local@example.com',
    password: 'pass123'
  });

  expect(loginRes.status).toBe(200);
  expect(loginRes.body.token).toBeDefined();
});
