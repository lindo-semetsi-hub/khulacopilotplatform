import { createHash, randomInt, timingSafeEqual } from 'node:crypto';

export const developmentVerificationCodeLifetimeMs = 15 * 60 * 1000;

export function createDevelopmentVerificationCode() {
  return randomInt(0, 1_000_000).toString().padStart(6, '0');
}

export function hashDevelopmentVerificationCode(code) {
  return createHash('sha256').update(code).digest('hex');
}

export function matchesDevelopmentVerificationCode(code, expectedHash) {
  if (!/^\d{6}$/.test(code) || !/^[\da-f]{64}$/i.test(expectedHash)) return false;
  const actual = Buffer.from(hashDevelopmentVerificationCode(code), 'hex');
  const expected = Buffer.from(expectedHash, 'hex');
  return timingSafeEqual(actual, expected);
}
