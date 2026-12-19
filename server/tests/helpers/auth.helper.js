import { User } from '../../src/models/User.js';
import { generateToken } from '../../src/services/auth.service.js';

export async function createTestUser(overrides = {}) {
  const userData = {
    name: 'Test Developer',
    email: `dev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}@example.com`,
    password: 'Password1',
    ...overrides,
  };

  return User.create(userData);
}

export async function getAuthToken(overrides = {}) {
  const user = await createTestUser(overrides);
  const token = generateToken(user._id);
  return { user: user.toJSON(), token };
}
