const { test, expect } = require('@playwright/test');

test('password secret is available', async () => {
  const password = process.env.TEST_PASSWORD;
  expect(password, 'TEST_PASSWORD is not set').toBeTruthy();
  console.log('Password is:', password);
});