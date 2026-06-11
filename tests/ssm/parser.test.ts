import {
  getSSMEntityType,
  getSSMFormat,
  isValidSSM,
  parseSSM,
} from '../../src/ssm/parser';
import { MalaysiaDevKitError } from '../../src/shared/errors';
import {
  INVALID_NEW_YEAR_BEFORE,
  INVALID_NEW_YEAR_FUTURE,
  INVALID_TOO_LONG,
  INVALID_TOO_SHORT,
  INVALID_UNKNOWN_SUFFIX,
  OLD_LOWERCASE,
  OLD_MISSING_DASH,
  OLD_WITH_SPACES,
  VALID_NEW_2017,
  VALID_NEW_2020,
  VALID_OLD_BHD,
  VALID_OLD_ENTERPRISE,
  VALID_OLD_LLP,
  VALID_OLD_NO_SUFFIX,
  VALID_OLD_SDN_BHD,
} from './fixtures';

describe('parseSSM', () => {
  describe('valid old format', () => {
    it('parses old format Sdn Bhd (suffix W)', () => {
      const r = parseSSM(VALID_OLD_SDN_BHD);
      expect(r.isValid).toBe(true);
      expect(r.format).toBe('OLD');
      expect(r.entityType).toBe('SDN_BHD');
      expect(r.entityTypeDescription).toBe('Sendirian Berhad');
      expect(r.suffix).toBe('W');
      expect(r.registrationYear).toBeNull();
      expect(r.formatted).toBe('123456-W');
    });

    it('parses old format Bhd (suffix X)', () => {
      const r = parseSSM(VALID_OLD_BHD);
      expect(r.isValid).toBe(true);
      expect(r.entityType).toBe('BHD');
      expect(r.entityTypeDescription).toBe('Berhad');
    });

    it('parses old format Enterprise (suffix D)', () => {
      const r = parseSSM(VALID_OLD_ENTERPRISE);
      expect(r.isValid).toBe(true);
      expect(r.entityType).toBe('ENTERPRISE');
    });

    it('parses old format LLP (suffix H)', () => {
      const r = parseSSM(VALID_OLD_LLP);
      expect(r.isValid).toBe(true);
      expect(r.entityType).toBe('LLP');
    });

    it('parses old format with no suffix (enterprise)', () => {
      const r = parseSSM(VALID_OLD_NO_SUFFIX);
      expect(r.isValid).toBe(true);
      expect(r.entityType).toBe('ENTERPRISE');
      expect(r.suffix).toBeNull();
      expect(r.formatted).toBe('123456');
    });

    it('normalises input with spaces instead of dashes', () => {
      const r = parseSSM(OLD_WITH_SPACES);
      expect(r.isValid).toBe(true);
      expect(r.formatted).toBe('123456-W');
    });

    it('normalises lowercase suffix', () => {
      const r = parseSSM(OLD_LOWERCASE);
      expect(r.isValid).toBe(true);
      expect(r.suffix).toBe('W');
    });

    it('parses old format without dash (missing dash)', () => {
      const r = parseSSM(OLD_MISSING_DASH);
      expect(r.isValid).toBe(true);
      expect(r.suffix).toBe('W');
      expect(r.formatted).toBe('123456-W');
    });
  });

  describe('valid new format', () => {
    it('parses new format registered 2020', () => {
      const r = parseSSM(VALID_NEW_2020);
      expect(r.isValid).toBe(true);
      expect(r.format).toBe('NEW');
      expect(r.registrationYear).toBe(2020);
      expect(r.entityType).toBe('SDN_BHD');
      expect(r.suffix).toBeNull();
    });

    it('parses new format registered 2017 (first valid year)', () => {
      const r = parseSSM(VALID_NEW_2017);
      expect(r.isValid).toBe(true);
      expect(r.registrationYear).toBe(2017);
    });
  });

  describe('invalid inputs', () => {
    it('returns invalid for too-short input', () => {
      const r = parseSSM(INVALID_TOO_SHORT);
      expect(r.isValid).toBe(false);
      expect(r.format).toBe('UNKNOWN');
      expect(r.errors[0]?.code).toBe('INVALID_FORMAT');
    });

    it('returns invalid for too-long input (not 12-digit)', () => {
      const r = parseSSM(INVALID_TOO_LONG);
      expect(r.isValid).toBe(false);
    });

    it('returns invalid for unknown suffix', () => {
      const r = parseSSM(INVALID_UNKNOWN_SUFFIX);
      expect(r.isValid).toBe(false);
      expect(r.errors[0]?.code).toBe('INVALID_SUFFIX');
      expect(r.entityType).toBe('UNKNOWN');
    });

    it('returns invalid for new format with year before 2017', () => {
      const r = parseSSM(INVALID_NEW_YEAR_BEFORE);
      expect(r.isValid).toBe(false);
      expect(r.errors[0]?.code).toBe('INVALID_YEAR');
    });

    it('returns invalid for new format with future year', () => {
      const r = parseSSM(INVALID_NEW_YEAR_FUTURE);
      expect(r.isValid).toBe(false);
      expect(r.errors[0]?.code).toBe('INVALID_YEAR');
    });
  });

  describe('result fields', () => {
    it('preserves raw input', () => {
      const r = parseSSM('  123456-w  ');
      expect(r.raw).toBe('  123456-w  ');
      expect(r.normalised).toBe('123456-W');
    });
  });

  describe('programmer errors', () => {
    it('throws MalaysiaDevKitError for non-string input', () => {
      expect(() => parseSSM(null as unknown as string)).toThrow(MalaysiaDevKitError);
    });
  });
});

describe('isValidSSM', () => {
  it('returns true for valid SSM', () => {
    expect(isValidSSM(VALID_NEW_2020)).toBe(true);
  });

  it('returns false for invalid SSM', () => {
    expect(isValidSSM(INVALID_TOO_SHORT)).toBe(false);
  });
});

describe('getSSMFormat', () => {
  it('returns NEW for new format', () => {
    expect(getSSMFormat(VALID_NEW_2020)).toBe('NEW');
  });

  it('returns OLD for old format', () => {
    expect(getSSMFormat(VALID_OLD_SDN_BHD)).toBe('OLD');
  });

  it('returns UNKNOWN for unrecognised format', () => {
    expect(getSSMFormat(INVALID_TOO_SHORT)).toBe('UNKNOWN');
  });
});

describe('getSSMEntityType', () => {
  it('returns entity type for valid SSM', () => {
    expect(getSSMEntityType(VALID_OLD_SDN_BHD)).toBe('SDN_BHD');
  });

  it('returns null for invalid SSM', () => {
    expect(getSSMEntityType(INVALID_TOO_SHORT)).toBeNull();
  });
});
