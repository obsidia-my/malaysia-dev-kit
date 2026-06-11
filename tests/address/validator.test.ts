import {
  getStateFromPostcode,
  isValidState,
  postcodeMatchesState,
  validatePostcode,
} from '../../src/address/validator';
import { MalaysiaDevKitError } from '../../src/shared/errors';

describe('validatePostcode', () => {
  it('returns entry for a known postcode', () => {
    const entry = validatePostcode('50000');
    expect(entry).not.toBeNull();
    expect(entry?.state).toBe('Wilayah Persekutuan Kuala Lumpur');
    expect(entry?.city).toBe('Kuala Lumpur');
  });

  it('returns null for an unknown postcode', () => {
    expect(validatePostcode('99999')).toBeNull();
  });

  it('pads 4-digit postcode to 5 digits', () => {
    const entry = validatePostcode('5000');
    expect(entry?.postcode).toBe('05000');
  });

  it('throws for non-string input', () => {
    expect(() => validatePostcode(null as unknown as string)).toThrow(MalaysiaDevKitError);
  });
});

describe('getStateFromPostcode', () => {
  it('returns state for known postcode', () => {
    expect(getStateFromPostcode('88000')).toBe('Sabah');
  });

  it('returns null for unknown postcode', () => {
    expect(getStateFromPostcode('99999')).toBeNull();
  });
});

describe('postcodeMatchesState', () => {
  it('returns true for matching postcode and state', () => {
    expect(postcodeMatchesState('50000', 'Wilayah Persekutuan Kuala Lumpur')).toBe(true);
  });

  it('returns false for mismatched postcode and state', () => {
    expect(postcodeMatchesState('50000', 'Selangor')).toBe(false);
  });

  it('returns false for unknown postcode', () => {
    expect(postcodeMatchesState('99999', 'Selangor')).toBe(false);
  });

  it('accepts normalised state name variant', () => {
    expect(postcodeMatchesState('50000', 'KL')).toBe(true);
  });

  it('throws for non-string inputs', () => {
    expect(() => postcodeMatchesState(null as unknown as string, 'Selangor')).toThrow(MalaysiaDevKitError);
    expect(() => postcodeMatchesState('50000', null as unknown as string)).toThrow(MalaysiaDevKitError);
  });
});

describe('isValidState', () => {
  it('returns true for canonical state name', () => {
    expect(isValidState('Selangor')).toBe(true);
    expect(isValidState('Wilayah Persekutuan Kuala Lumpur')).toBe(true);
    expect(isValidState('Sabah')).toBe(true);
    expect(isValidState('Sarawak')).toBe(true);
  });

  it('returns false for non-canonical or unknown state', () => {
    expect(isValidState('KL')).toBe(false);
    expect(isValidState('Some Random Place')).toBe(false);
  });
});
