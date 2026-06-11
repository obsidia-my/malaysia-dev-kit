import { assertString, isAllDigits, stripFormatting } from '../shared/utils';
import { BIRTH_PLACE_CODES, MALAYSIA_CODES } from './data/states';
import type { Gender, MyKadError, MyKadParseResult, MyKadType } from './types';

const CURRENT_YEAR_2_DIGIT = new Date().getFullYear() % 100;

function resolveYear(yy: number, birthPlaceCode: string): number {
  if (birthPlaceCode === '98') return 1800 + yy;
  return yy <= CURRENT_YEAR_2_DIGIT ? 2000 + yy : 1900 + yy;
}

function isValidDate(year: number, month: number, day: number): boolean {
  if (month < 1 || month > 12) return false;
  if (day < 1) return false;
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Parses a Malaysian IC number and returns structured data including
 * date of birth, gender, birth place, and IC type.
 *
 * @param input - IC number string, with or without dashes
 * @returns Full parse result object. Always returns a result — check `isValid`
 *          and `errors` to determine validity.
 *
 * @example
 * const result = parseMyKad('900101-14-1234');
 * // result.dateOfBirth.formatted === '01/01/1990'
 * // result.gender === 'MALE'
 * // result.birthPlace.description === 'Wilayah Persekutuan Kuala Lumpur'
 * // result.type === 'MYKAD'
 */
export function parseMyKad(input: string): MyKadParseResult {
  assertString(input, 'MYKAD');

  const raw = input;
  const normalised = stripFormatting(input.trim());
  const errors: MyKadError[] = [];

  const formatted =
    normalised.length === 12
      ? `${normalised.slice(0, 6)}-${normalised.slice(6, 8)}-${normalised.slice(8, 12)}`
      : normalised;

  // Check length
  if (normalised.length !== 12) {
    errors.push({
      code: 'INVALID_LENGTH',
      message: `IC number must be 12 digits after removing dashes and spaces. Got ${normalised.length}.`,
      field: 'LENGTH',
    });
  }

  // Check characters
  if (normalised.length > 0 && !isAllDigits(normalised)) {
    errors.push({
      code: 'INVALID_CHARACTERS',
      message: 'IC number must contain only numeric digits.',
      field: 'FORMAT',
    });
  }

  if (errors.length > 0) {
    return {
      raw,
      normalised,
      formatted,
      isValid: false,
      type: 'UNKNOWN',
      gender: 'MALE',
      dateOfBirth: null,
      birthPlace: null,
      errors,
    };
  }

  const yyStr = normalised.slice(0, 2);
  const mmStr = normalised.slice(2, 4);
  const ddStr = normalised.slice(4, 6);
  const pbStr = normalised.slice(6, 8);
  const gStr = normalised.slice(11, 12);

  const yy = parseInt(yyStr, 10);
  const mm = parseInt(mmStr, 10);
  const dd = parseInt(ddStr, 10);
  const gDigit = parseInt(gStr, 10);

  const year = resolveYear(yy, pbStr);
  const dateValid = isValidDate(year, mm, dd);

  if (!dateValid) {
    errors.push({
      code: 'INVALID_DATE',
      message: `Date ${ddStr}/${mmStr}/${year} is not a valid calendar date.`,
      field: 'DATE',
    });
  }

  const birthPlaceDescription = BIRTH_PLACE_CODES[pbStr];
  const birthPlaceKnown = birthPlaceDescription !== undefined;

  if (!birthPlaceKnown) {
    errors.push({
      code: 'INVALID_BIRTH_PLACE_CODE',
      message: `Birth place code "${pbStr}" is not a recognised Malaysian IC birth place code.`,
      field: 'BIRTH_PLACE',
    });
  }

  const isMalaysia = MALAYSIA_CODES.has(pbStr);
  const isAbroad = birthPlaceKnown && !isMalaysia;

  const gender: Gender = gDigit % 2 === 0 ? 'FEMALE' : 'MALE';

  const type: MyKadType = !birthPlaceKnown
    ? 'UNKNOWN'
    : isMalaysia
      ? 'MYKAD'
      : 'MYPR';

  const dateOfBirth =
    dateValid
      ? {
          year,
          month: mm,
          day: dd,
          formatted: `${pad2(dd)}/${pad2(mm)}/${year}`,
          iso: `${year}-${pad2(mm)}-${pad2(dd)}`,
        }
      : null;

  const birthPlace =
    birthPlaceKnown
      ? {
          code: pbStr,
          description: birthPlaceDescription,
          isMalaysia,
          isAbroad,
        }
      : null;

  return {
    raw,
    normalised,
    formatted,
    isValid: errors.length === 0,
    type,
    gender,
    dateOfBirth,
    birthPlace,
    errors,
  };
}

/**
 * Quick boolean check for whether an IC number is valid.
 *
 * @param input - IC number string, with or without dashes
 *
 * @example
 * isValidMyKad('900101-14-1234') // true
 * isValidMyKad('ABCDEF')         // false
 */
export function isValidMyKad(input: string): boolean {
  return parseMyKad(input).isValid;
}

/**
 * Extracts the date of birth from a Malaysian IC number as a JS Date object.
 *
 * @param input - IC number string
 * @returns Date object or null if IC is invalid or date cannot be parsed
 *
 * @example
 * getMyKadDateOfBirth('900101-14-1234') // Date(1990, 0, 1)
 */
export function getMyKadDateOfBirth(input: string): Date | null {
  const result = parseMyKad(input);
  if (result.dateOfBirth === null) return null;
  return new Date(result.dateOfBirth.year, result.dateOfBirth.month - 1, result.dateOfBirth.day);
}

/**
 * Extracts gender from a Malaysian IC number.
 *
 * @param input - IC number string
 * @returns 'MALE' or 'FEMALE', or null if IC is invalid
 *
 * @example
 * getMyKadGender('900101-14-1234') // 'MALE'
 * getMyKadGender('900101-14-1235') // 'MALE' (odd = male)
 */
export function getMyKadGender(input: string): Gender | null {
  const result = parseMyKad(input);
  if (!result.isValid) return null;
  return result.gender;
}

/**
 * Extracts birth place information from a Malaysian IC number.
 *
 * @param input - IC number string
 * @returns Birth place object or null if IC is invalid
 *
 * @example
 * getMyKadBirthPlace('900101-14-1234')
 * // { code: '14', description: 'Wilayah Persekutuan Kuala Lumpur', isMalaysia: true, isAbroad: false }
 */
export function getMyKadBirthPlace(input: string): MyKadParseResult['birthPlace'] {
  return parseMyKad(input).birthPlace;
}
