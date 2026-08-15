const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let app; let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGODB_URI = uri;
  process.env.JWT_SECRET = 'test-secret';
  // connect mongoose directly
  const connectDB = require('../src/config/db');
  await connectDB();
  app = require('../src/app');
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

test('register and login flow', async () => {
  const server = request(app);
  const res = await server.post('/api/auth/register').send({ name: 'Test', email: 't@example.com', password: 'pass123' });
  expect(res.status).toBe(200);
  expect(res.body.token).toBeDefined();

  const res2 = await server.post('/api/auth/login').send({ email: 't@example.com', password: 'pass123' });
  expect(res2.status).toBe(200);
  expect(res2.body.token).toBeDefined();
});
