import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('POST /v1/verify returns no_credentials for an unsigned asset', async ({ request }) => {
  const res = await request.post('/v1/verify?ext=jpg', {
    headers: { 'x-token': 'e2e-token', 'content-type': 'image/jpeg' },
    data: readFileSync('tests/fixtures/unsigned.jpg')
  });
  expect(res.status()).toBe(200);
  expect((await res.json()).state).toBe('no_credentials');
});

test('POST /v1/verify rejects a missing token', async ({ request }) => {
  const res = await request.post('/v1/verify?ext=jpg', {
    headers: { 'content-type': 'image/jpeg' },
    data: readFileSync('tests/fixtures/unsigned.jpg')
  });
  expect(res.status()).toBe(401);
});
