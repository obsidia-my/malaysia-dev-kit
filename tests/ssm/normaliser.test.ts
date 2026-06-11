import { normaliseSSM } from '../../src/ssm/normaliser';
import { MalaysiaDevKitError } from '../../src/shared/errors';

describe('normaliseSSM', () => {
  it('normalises old format with lowercase suffix', () => {
    expect(normaliseSSM('123456-w')).toBe('123456-W');
  });

  it('normalises old format missing dash', () => {
    expect(normaliseSSM('123456W')).toBe('123456-W');
  });

  it('normalises new format unchanged', () => {
    expect(normaliseSSM('202001234567')).toBe('202001234567');
  });

  it('returns normalised string for unknown format', () => {
    expect(normaliseSSM('XXX')).toBe('XXX');
  });

  it('throws for non-string input', () => {
    expect(() => normaliseSSM(null as unknown as string)).toThrow(MalaysiaDevKitError);
  });
});
