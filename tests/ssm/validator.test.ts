import { isValidSSM } from '../../src/ssm/validator';

describe('isValidSSM (re-export from validator)', () => {
  it('returns true for a valid SSM number', () => {
    expect(isValidSSM('202001234567')).toBe(true);
  });

  it('returns false for an invalid SSM number', () => {
    expect(isValidSSM('XXX')).toBe(false);
  });
});
