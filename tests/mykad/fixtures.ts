/**
 * Test fixtures for MyKad parsing.
 * All IC numbers here are synthetic — not real persons.
 */

// Valid: male, born in WP KL (14), 1 Jan 1990 — last digit 1 (odd = MALE)
export const VALID_MALE_KL = '900101141231';
// Valid: female, born in WP KL (14), 1 Jan 1990 — last digit 2 (even = FEMALE)
export const VALID_FEMALE_KL = '900101141232';
// Valid: born abroad — Indonesia (61)
export const VALID_ABROAD = '900101611234';
// Valid: born in Sabah (12)
export const VALID_SABAH = '900101121234';
// Valid: born in Sarawak (13)
export const VALID_SARAWAK = '900101131234';
// Valid: with dashes
export const VALID_WITH_DASHES = '900101-14-1234';
// Valid: with spaces
export const VALID_WITH_SPACES = '900101 14 1234';
// Valid: year 2000s (yy=05 → 2005)
export const VALID_2000s = '050101141234';
// Valid: year 1900s (yy=85 → 1985)
export const VALID_1900s = '850101141234';
// Valid: gender digit 0 (female)
export const VALID_GENDER_ZERO = '900101141230';
// Valid: birth place code 98 (pre-1900 special case) — last digit 1 = MALE
export const VALID_BIRTH_98 = '900101981231';
// Invalid: 11 digits
export const INVALID_11_DIGITS = '90010114123';
// Invalid: 13 digits
export const INVALID_13_DIGITS = '9001011412345';
// Invalid: contains letters
export const INVALID_LETTERS = '9001011412AB';
// Invalid: invalid date month 13
export const INVALID_DATE_MONTH = '901301141234';
// Invalid: invalid date day 32
export const INVALID_DATE_DAY = '903201141234';
// Invalid: invalid date day 0
export const INVALID_DATE_DAY_ZERO = '900100141234';
// Invalid: unknown birth place code (e.g. 17)
export const INVALID_BIRTH_PLACE = '900101171234';
// Edge: all zeros
export const EDGE_ALL_ZEROS = '000000000000';
