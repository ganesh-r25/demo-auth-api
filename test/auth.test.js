const { test } = require('node:test');
const assert = require('node:assert');
const { login } = require('../src/controllers/auth.controller');

function mockRes() {
  return {
    statusCode: null,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(data) { this.body = data; return this; },
  };
}

test('valid login returns 200', () => {
  const res = mockRes();
  login({ body: { email: 'demo@example.com', password: 'demo-pass-123' } }, res);
  assert.strictEqual(res.statusCode, 200);
});

test('invalid login returns 401 (Unauthorized)', () => {
  const res = mockRes();
  login({ body: { email: 'demo@example.com', password: 'wrong' } }, res);
  assert.strictEqual(res.statusCode, 401);
});
