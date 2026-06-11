import { isValidMyKad } from '../../src/mykad/validator';

describe('isValidMyKad (re-export from validator)', () => {
  it('returns true for valid IC', () => {
    expect(isValidMyKad('900101141234')).toBe(true);
  });

  it('returns false for invalid IC', () => {
    expect(isValidMyKad('123')).toBe(false);
  });
});
