import { parseAddress } from '../../src/address/parser';
import { MalaysiaDevKitError } from '../../src/shared/errors';
import {
  ADDRESS_4_DIGIT_POSTCODE,
  ADDRESS_FREEFORM,
  ADDRESS_INVALID_POSTCODE,
  ADDRESS_MISSING_POSTCODE,
  ADDRESS_MULTILINE,
  ADDRESS_SABAH,
  ADDRESS_SARAWAK,
  ADDRESS_VALID_POSTCODE_MATCHING_STATE,
  ADDRESS_VALID_POSTCODE_MISMATCHED_STATE,
  ADDRESS_WITH_JLN,
  ADDRESS_WITH_TMN,
  FULL_ADDRESS_KL,
} from './fixtures';

describe('parseAddress', () => {
  it('parses a full well-formed address', () => {
    const r = parseAddress(FULL_ADDRESS_KL);
    expect(r.isValid).toBe(true);
    expect(r.postcode).toBe('55000');
    expect(r.state).toBe('Wilayah Persekutuan Kuala Lumpur');
    expect(r.country).toBe('Malaysia');
    expect(r.postcodeValid).toBe(true);
    expect(r.errors).toHaveLength(0);
  });

  it('expands Jln abbreviation to Jalan', () => {
    const r = parseAddress(ADDRESS_WITH_JLN);
    expect(r.warnings.some((w) => w.code === 'ABBREVIATION_EXPANDED' && w.original === 'Jln')).toBe(true);
  });

  it('expands Tmn abbreviation to Taman', () => {
    const r = parseAddress(ADDRESS_WITH_TMN);
    expect(r.warnings.some((w) => w.code === 'ABBREVIATION_EXPANDED' && w.original === 'Tmn')).toBe(true);
  });

  it('validates postcode and matching state — no errors', () => {
    const r = parseAddress(ADDRESS_VALID_POSTCODE_MATCHING_STATE);
    expect(r.postcodeValid).toBe(true);
    expect(r.postcodeStateMatch).toBe(true);
    expect(r.errors.some((e) => e.code === 'POSTCODE_STATE_MISMATCH')).toBe(false);
  });

  it('detects postcode/state mismatch as an error', () => {
    const r = parseAddress(ADDRESS_VALID_POSTCODE_MISMATCHED_STATE);
    expect(r.errors.some((e) => e.code === 'POSTCODE_STATE_MISMATCH')).toBe(true);
    expect(r.postcodeStateMatch).toBe(false);
  });

  it('returns INVALID_POSTCODE error for unrecognised postcode', () => {
    const r = parseAddress(ADDRESS_INVALID_POSTCODE);
    expect(r.isValid).toBe(false);
    expect(r.errors.some((e) => e.code === 'INVALID_POSTCODE')).toBe(true);
    expect(r.postcodeValid).toBe(false);
  });

  it('returns MISSING_POSTCODE error when no postcode present', () => {
    const r = parseAddress(ADDRESS_MISSING_POSTCODE);
    expect(r.errors.some((e) => e.code === 'MISSING_POSTCODE')).toBe(true);
    expect(r.postcode).toBeNull();
  });

  it('parses address in Sabah correctly', () => {
    const r = parseAddress(ADDRESS_SABAH);
    expect(r.postcode).toBe('88000');
    expect(r.state).toBe('Sabah');
    expect(r.stateCode).toBe('SBH');
    expect(r.postcodeValid).toBe(true);
  });

  it('parses address in Sarawak correctly', () => {
    const r = parseAddress(ADDRESS_SARAWAK);
    expect(r.postcode).toBe('93000');
    expect(r.state).toBe('Sarawak');
    expect(r.postcodeValid).toBe(true);
  });

  it('pads 4-digit postcode to 5 digits with a warning', () => {
    const r = parseAddress(ADDRESS_4_DIGIT_POSTCODE);
    expect(r.postcode).toBe('05000');
    expect(r.warnings.some((w) => w.code === 'POSTCODE_PADDED')).toBe(true);
  });

  it('parses a freeform single-string address', () => {
    const r = parseAddress(ADDRESS_FREEFORM);
    expect(r.postcode).toBe('55100');
    expect(r.state).toBe('Wilayah Persekutuan Kuala Lumpur');
  });

  it('parses a multiline address', () => {
    const r = parseAddress(ADDRESS_MULTILINE);
    expect(r.postcode).toBe('55000');
    expect(r.state).toBe('Wilayah Persekutuan Kuala Lumpur');
    expect(r.isValid).toBe(true);
  });

  it('returns normalisedSingle as non-empty string', () => {
    const r = parseAddress(FULL_ADDRESS_KL);
    expect(typeof r.normalisedSingle).toBe('string');
    expect(r.normalisedSingle.length).toBeGreaterThan(0);
    expect(r.normalisedLines.length).toBeGreaterThan(0);
  });

  it('extracts floor number', () => {
    const r = parseAddress('Tingkat 3, Menara KLCC, Jalan Ampang, 50450 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur');
    expect(r.floor).not.toBeNull();
  });

  it('extracts building name', () => {
    const r = parseAddress('Menara Maybank, Jalan Tun Perak, 50050 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur');
    expect(r.building).not.toBeNull();
  });

  it('extracts block', () => {
    const r = parseAddress('Blok A, Jalan Ampang, 50450 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur');
    expect(r.block).not.toBeNull();
  });

  it('extracts section', () => {
    const r = parseAddress('Seksyen 14, Jalan Universiti, 46200 Petaling Jaya, Selangor');
    expect(r.section).not.toBeNull();
  });

  it('returns postcodeStateMatch false for invalid postcode', () => {
    const r = parseAddress('Jalan Ampang, 99999 Kuala Lumpur, Selangor');
    expect(r.postcodeStateMatch).toBe(false);
  });

  it('throws MalaysiaDevKitError for non-string input', () => {
    expect(() => parseAddress(null as unknown as string)).toThrow(MalaysiaDevKitError);
  });
});
