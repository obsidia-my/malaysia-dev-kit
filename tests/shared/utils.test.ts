import { MalaysiaDevKitError } from '../../src/shared/errors';
import { assertString, isAllDigits, padLeft, stripFormatting } from '../../src/shared/utils';

describe('stripFormatting', () => {
  it('removes dashes', () => {
    expect(stripFormatting('900101-14-1234')).toBe('900101141234');
  });

  it('removes spaces', () => {
    expect(stripFormatting('900101 14 1234')).toBe('900101141234');
  });

  it('removes mixed dashes and spaces', () => {
    expect(stripFormatting('9001 01-14-12 34')).toBe('900101141234');
  });
});

describe('isAllDigits', () => {
  it('returns true for all-digit string', () => {
    expect(isAllDigits('123456')).toBe(true);
  });

  it('returns false when letters present', () => {
    expect(isAllDigits('12345A')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(isAllDigits('')).toBe(false);
  });
});

describe('padLeft', () => {
  it('pads a short string with leading zeros', () => {
    expect(padLeft('1234', 5)).toBe('01234');
  });

  it('does not pad if already at target length', () => {
    expect(padLeft('12345', 5)).toBe('12345');
  });
});

describe('assertString', () => {
  it('does not throw for a string', () => {
    expect(() => assertString('hello', 'MYKAD')).not.toThrow();
  });

  it('throws MalaysiaDevKitError for null', () => {
    expect(() => assertString(null, 'MYKAD')).toThrow(MalaysiaDevKitError);
  });

  it('throws MalaysiaDevKitError for number', () => {
    expect(() => assertString(42, 'SSM')).toThrow(MalaysiaDevKitError);
  });
});
