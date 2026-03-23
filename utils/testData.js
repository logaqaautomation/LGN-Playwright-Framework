import dotenv from 'dotenv';

dotenv.config();

/**
 * Test credentials and configuration
 */
export const testConfig = {
  baseUrl: process.env.BASE_URL || 'https://loga-insurance-application.onrender.com',
  username: process.env.USERNAME || 'loga-automation',
  password: process.env.PASSWORD || 'test1234',
  environment: process.env.ENVIRONMENT || 'production',
  headless: process.env.HEADLESS === 'true',
};

/**
 * Valid test credentials for login
 */
export const validCredentials = {
  username: testConfig.username,
  password: testConfig.password,
};

/**
 * Invalid test credentials for negative testing
 */
export const invalidCredentials = {
  invalidUsername: {
    username: 'invalid_user',
    password: testConfig.password,
  },
  invalidPassword: {
    username: testConfig.username,
    password: 'wrongpassword123',
  },
  emptyUsername: {
    username: '',
    password: testConfig.password,
  },
  emptyPassword: {
    username: testConfig.username,
    password: '',
  },
};

export default testConfig;
