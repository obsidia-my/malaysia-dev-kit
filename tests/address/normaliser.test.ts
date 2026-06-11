import { expandAbbreviations, formatAddress, normaliseAddress, normaliseStateName } from '../../src/address/normaliser';
import { MalaysiaDevKitError } from '../../src/shared/errors';

describe('expandAbbreviations', () => {
  it('expands Jln to Jalan', () => {
    const { result, warnings } = expandAbbreviations('Jln Ampang');
    expect(result).toBe('Jalan Ampang');
    expect(warnings[0]?.original).toBe('Jln');
  });

  it('expands Tmn to Taman', () => {
    const { result } = expandAbbreviations('Tmn Kerinchi');
    expect(result).toBe('Taman Kerinchi');
  });

  it('expands KL as standalone to Kuala Lumpur', () => {
    const { result, warnings } = expandAbbreviations('50000 KL');
    expect(result).toBe('50000 Kuala Lumpur');
    expect(warnings[0]?.original).toBe('KL');
  });

  it('does not expand KL inside a word like KLCC', () => {
    const { result } = expandAbbreviations('KLCC');
    expect(result).toBe('KLCC');
  });

  it('returns no warnings when nothing is expanded', () => {
    const { warnings } = expandAbbreviations('Jalan Ampang');
    expect(warnings).toHaveLength(0);
  });
});

describe('normaliseStateName', () => {
  it('normalises Penang to Pulau Pinang', () => {
    const { result, warning } = normaliseStateName('Penang');
    expect(result).toBe('Pulau Pinang');
    expect(warning?.code).toBe('STATE_NAME_NORMALISED');
  });

  it('returns canonical name unchanged with no warning', () => {
    const { result, warning } = normaliseStateName('Selangor');
    expect(result).toBe('Selangor');
    expect(warning).toBeNull();
  });

  it('returns unknown state unchanged', () => {
    const { result, warning } = normaliseStateName('Unknown Place');
    expect(result).toBe('Unknown Place');
    expect(warning).toBeNull();
  });
});

describe('normaliseAddress', () => {
  it('expands abbreviations and returns clean string', () => {
    const result = normaliseAddress('No. 5, Jln Ampang, Tmn Ampang, 55000 KL, Selangor');
    expect(result).toContain('Jalan Ampang');
    expect(result).toContain('Taman Ampang');
    expect(result).toContain('Kuala Lumpur');
  });

  it('throws for non-string input', () => {
    expect(() => normaliseAddress(null as unknown as string)).toThrow(MalaysiaDevKitError);
  });
});

describe('formatAddress', () => {
  it('formats parts into a comma-separated string', () => {
    const result = formatAddress({
      unit: 'No. 5',
      street: 'Jalan Ampang',
      postcode: '55000',
      city: 'Kuala Lumpur',
      state: 'Wilayah Persekutuan Kuala Lumpur',
    });
    expect(result).toContain('No. 5');
    expect(result).toContain('Jalan Ampang');
    expect(result).toContain('Malaysia');
  });

  it('omits null fields', () => {
    const result = formatAddress({ unit: null, street: 'Jalan Ampang', state: 'Selangor' });
    expect(result).not.toContain('null');
  });

  it('handles all-null parts', () => {
    const result = formatAddress({});
    expect(result).toBe('Malaysia');
  });

  it('uses postcode with null city (no city in output)', () => {
    const result = formatAddress({ postcode: '50000', city: null });
    expect(result).toContain('50000');
  });

  it('uses city when postcode is null', () => {
    const result = formatAddress({ postcode: null, city: 'Kuala Lumpur' });
    expect(result).toContain('Kuala Lumpur');
  });

  it('uses provided country over default Malaysia', () => {
    const result = formatAddress({ country: 'Singapore' });
    expect(result).toBe('Singapore');
  });
});
