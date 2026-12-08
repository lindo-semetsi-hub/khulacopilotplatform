import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDevelopmentVerificationCode,
  hashDevelopmentVerificationCode,
  matchesDevelopmentVerificationCode
} from './development-verification.js';

test('creates a six-digit development verification code', () => {
  assert.match(createDevelopmentVerificationCode(), /^\d{6}$/);
});

test('matches a code using its stored hash and rejects invalid values', () => {
  const code = '004281';
  const hash = hashDevelopmentVerificationCode(code);

  assert.notEqual(hash, code);
  assert.equal(matchesDevelopmentVerificationCode(code, hash), true);
  assert.equal(matchesDevelopmentVerificationCode('004282', hash), false);
  assert.equal(matchesDevelopmentVerificationCode('4281', hash), false);
});
