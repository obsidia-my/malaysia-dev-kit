import {
  getMyKadBirthPlace,
  getMyKadDateOfBirth,
  getMyKadGender,
  isValidMyKad,
  parseMyKad,
} from '../../src/mykad/parser';
import { MalaysiaDevKitError } from '../../src/shared/errors';
import {
  EDGE_ALL_ZEROS,
  INVALID_11_DIGITS,
  INVALID_13_DIGITS,
  INVALID_BIRTH_PLACE,
  INVALID_DATE_DAY,
  INVALID_DATE_DAY_ZERO,
  INVALID_DATE_MONTH,
  INVALID_LETTERS,
  VALID_1900s,
  VALID_2000s,
  VALID_ABROAD,
  VALID_BIRTH_98,
  VALID_FEMALE_KL,
  VALID_GENDER_ZERO,
  VALID_MALE_KL,
  VALID_SABAH,
  VALID_SARAWAK,
  VALID_WITH_DASHES,
  VALID_WITH_SPACES,
} from './fixtures';

describe('parseMyKad', () => {
  describe('valid ICs', () => {
    it('parses a valid male IC born in WP KL', () => {
      const r = parseMyKad(VALID_MALE_KL);
      expect(r.isValid).toBe(true);
      expect(r.gender).toBe('MALE');
      expect(r.type).toBe('MYKAD');
      expect(r.birthPlace?.code).toBe('14');
      expect(r.birthPlace?.description).toBe('Wilayah Persekutuan Kuala Lumpur');
      expect(r.birthPlace?.isMalaysia).toBe(true);
      expect(r.birthPlace?.isAbroad).toBe(false);
      expect(r.errors).toHaveLength(0);
    });

    it('parses a valid female IC born in WP KL', () => {
      const r = parseMyKad(VALID_FEMALE_KL);
      expect(r.isValid).toBe(true);
      expect(r.gender).toBe('FEMALE');
    });

    it('parses a valid IC born abroad (Indonesia code 61)', () => {
      const r = parseMyKad(VALID_ABROAD);
      expect(r.isValid).toBe(true);
      expect(r.type).toBe('MYPR');
      expect(r.birthPlace?.code).toBe('61');
      expect(r.birthPlace?.description).toBe('Indonesia');
      expect(r.birthPlace?.isMalaysia).toBe(false);
      expect(r.birthPlace?.isAbroad).toBe(true);
    });

    it('parses a valid IC born in Sabah (code 12)', () => {
      const r = parseMyKad(VALID_SABAH);
      expect(r.isValid).toBe(true);
      expect(r.birthPlace?.code).toBe('12');
      expect(r.birthPlace?.description).toBe('Sabah');
    });

    it('parses a valid IC born in Sarawak (code 13)', () => {
      const r = parseMyKad(VALID_SARAWAK);
      expect(r.isValid).toBe(true);
      expect(r.birthPlace?.code).toBe('13');
      expect(r.birthPlace?.description).toBe('Sarawak');
    });

    it('accepts IC with dashes', () => {
      const r = parseMyKad(VALID_WITH_DASHES);
      expect(r.isValid).toBe(true);
      expect(r.normalised).toBe('900101141234');
      expect(r.formatted).toBe('900101-14-1234');
    });

    it('accepts IC with spaces', () => {
      const r = parseMyKad(VALID_WITH_SPACES);
      expect(r.isValid).toBe(true);
      expect(r.normalised).toBe('900101141234');
    });

    it('resolves year to 2000s when YY <= current 2-digit year', () => {
      const r = parseMyKad(VALID_2000s);
      expect(r.isValid).toBe(true);
      expect(r.dateOfBirth?.year).toBe(2005);
    });

    it('resolves year to 1900s when YY > current 2-digit year', () => {
      const r = parseMyKad(VALID_1900s);
      expect(r.isValid).toBe(true);
      expect(r.dateOfBirth?.year).toBe(1985);
    });

    it('parses gender digit 0 as FEMALE', () => {
      const r = parseMyKad(VALID_GENDER_ZERO);
      expect(r.isValid).toBe(true);
      expect(r.gender).toBe('FEMALE');
    });

    it('handles birth place code 98 (pre-1900 special case)', () => {
      const r = parseMyKad(VALID_BIRTH_98);
      expect(r.isValid).toBe(true);
      expect(r.birthPlace?.code).toBe('98');
      expect(r.dateOfBirth?.year).toBe(1890);
    });

    it('returns correct dateOfBirth fields', () => {
      const r = parseMyKad(VALID_MALE_KL);
      expect(r.dateOfBirth).not.toBeNull();
      expect(r.dateOfBirth?.year).toBe(1990);
      expect(r.dateOfBirth?.month).toBe(1);
      expect(r.dateOfBirth?.day).toBe(1);
      expect(r.dateOfBirth?.formatted).toBe('01/01/1990');
      expect(r.dateOfBirth?.iso).toBe('1990-01-01');
    });

    it('returns raw and formatted fields correctly', () => {
      const r = parseMyKad('900101141234');
      expect(r.raw).toBe('900101141234');
      expect(r.formatted).toBe('900101-14-1234');
      expect(r.normalised).toBe('900101141234');
    });
  });

  describe('invalid ICs', () => {
    it('returns isValid false for 11-digit input', () => {
      const r = parseMyKad(INVALID_11_DIGITS);
      expect(r.isValid).toBe(false);
      expect(r.errors[0]?.code).toBe('INVALID_LENGTH');
      expect(r.errors[0]?.field).toBe('LENGTH');
    });

    it('returns isValid false for 13-digit input', () => {
      const r = parseMyKad(INVALID_13_DIGITS);
      expect(r.isValid).toBe(false);
      expect(r.errors[0]?.code).toBe('INVALID_LENGTH');
    });

    it('returns isValid false for input with letters', () => {
      const r = parseMyKad(INVALID_LETTERS);
      expect(r.isValid).toBe(false);
      expect(r.errors.some((e) => e.code === 'INVALID_CHARACTERS')).toBe(true);
    });

    it('returns isValid false for invalid date month (13)', () => {
      const r = parseMyKad(INVALID_DATE_MONTH);
      expect(r.isValid).toBe(false);
      expect(r.errors.some((e) => e.code === 'INVALID_DATE')).toBe(true);
    });

    it('returns isValid false for invalid date day (32)', () => {
      const r = parseMyKad(INVALID_DATE_DAY);
      expect(r.isValid).toBe(false);
      expect(r.errors.some((e) => e.code === 'INVALID_DATE')).toBe(true);
    });

    it('returns isValid false for invalid date day (0)', () => {
      const r = parseMyKad(INVALID_DATE_DAY_ZERO);
      expect(r.isValid).toBe(false);
      expect(r.errors.some((e) => e.code === 'INVALID_DATE')).toBe(true);
    });

    it('returns isValid false for unknown birth place code', () => {
      const r = parseMyKad(INVALID_BIRTH_PLACE);
      expect(r.isValid).toBe(false);
      expect(r.errors.some((e) => e.code === 'INVALID_BIRTH_PLACE_CODE')).toBe(true);
      expect(r.birthPlace).toBeNull();
    });
  });

  describe('edge cases', () => {
    it('handles all-zeros IC (invalid date)', () => {
      const r = parseMyKad(EDGE_ALL_ZEROS);
      expect(r.isValid).toBe(false);
      expect(r.errors.some((e) => e.code === 'INVALID_DATE')).toBe(true);
    });

    it('preserves raw input including dashes', () => {
      const r = parseMyKad('900101-14-1234');
      expect(r.raw).toBe('900101-14-1234');
    });

    it('trims leading/trailing whitespace', () => {
      const r = parseMyKad('  900101141234  ');
      expect(r.isValid).toBe(true);
      expect(r.normalised).toBe('900101141234');
    });
  });

  describe('programmer errors', () => {
    it('throws MalaysiaDevKitError when non-string is passed', () => {
      expect(() => parseMyKad(null as unknown as string)).toThrow(MalaysiaDevKitError);
      expect(() => parseMyKad(undefined as unknown as string)).toThrow(MalaysiaDevKitError);
    });
  });
});

describe('isValidMyKad', () => {
  it('returns true for a valid IC', () => {
    expect(isValidMyKad(VALID_MALE_KL)).toBe(true);
  });

  it('returns false for an invalid IC', () => {
    expect(isValidMyKad(INVALID_11_DIGITS)).toBe(false);
  });
});

describe('getMyKadDateOfBirth', () => {
  it('returns a Date object for a valid IC', () => {
    const d = getMyKadDateOfBirth(VALID_MALE_KL);
    expect(d).toBeInstanceOf(Date);
    expect(d?.getFullYear()).toBe(1990);
    expect(d?.getMonth()).toBe(0);
    expect(d?.getDate()).toBe(1);
  });

  it('returns null for an invalid IC', () => {
    expect(getMyKadDateOfBirth(INVALID_11_DIGITS)).toBeNull();
  });

  it('returns null for IC with invalid date', () => {
    expect(getMyKadDateOfBirth(INVALID_DATE_MONTH)).toBeNull();
  });
});

describe('getMyKadGender', () => {
  it('returns MALE for odd last digit', () => {
    expect(getMyKadGender(VALID_MALE_KL)).toBe('MALE');
  });

  it('returns FEMALE for even last digit', () => {
    expect(getMyKadGender(VALID_FEMALE_KL)).toBe('FEMALE');
  });

  it('returns FEMALE for gender digit 0', () => {
    expect(getMyKadGender(VALID_GENDER_ZERO)).toBe('FEMALE');
  });

  it('returns null for invalid IC', () => {
    expect(getMyKadGender(INVALID_11_DIGITS)).toBeNull();
  });
});

describe('getMyKadBirthPlace', () => {
  it('returns birthPlace for valid IC', () => {
    const bp = getMyKadBirthPlace(VALID_MALE_KL);
    expect(bp?.code).toBe('14');
    expect(bp?.description).toBe('Wilayah Persekutuan Kuala Lumpur');
  });

  it('returns null for IC with unknown birth place', () => {
    expect(getMyKadBirthPlace(INVALID_BIRTH_PLACE)).toBeNull();
  });
});
