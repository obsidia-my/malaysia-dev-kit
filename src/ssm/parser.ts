import { assertString } from '../shared/utils';
import { SUFFIX_MAP } from './data/entity-suffixes';
import type { SSMEntityType, SSMError, SSMFormat, SSMParseResult } from './types';

const CURRENT_YEAR = new Date().getFullYear();
const NEW_FORMAT_START_YEAR = 2017;

/** Pattern for old format: 6-9 digits, optional dash, optional 1-2 letter suffix */
const OLD_FORMAT_RE = /^(\d{6,9})(?:-?([A-Z]{1,2}))?$/;
/** Pattern for new format: exactly 12 digits */
const NEW_FORMAT_RE = /^\d{12}$/;

type ParsedFormat =
  | { kind: 'NEW'; normalised: string }
  | { kind: 'OLD'; number: string; suffix: string; normalised: string }
  | { kind: 'UNKNOWN'; normalised: string };

function parseFormat(input: string): ParsedFormat {
  const normalised = input.trim().replace(/\s/g, '').toUpperCase();
  if (NEW_FORMAT_RE.test(normalised)) {
    return { kind: 'NEW', normalised };
  }
  const match = OLD_FORMAT_RE.exec(normalised);
  if (match !== null) {
    /* istanbul ignore next -- group 1 is required in regex, default unreachable */
    const [, number = '', suffix = ''] = match;
    return { kind: 'OLD', number, suffix, normalised };
  }
  return { kind: 'UNKNOWN', normalised };
}

/**
 * Parses a Malaysian SSM company registration number (old or new format).
 *
 * @param input - SSM number string with or without dashes, any case
 * @returns Full parse result. Always returns a result — check `isValid` and `errors`.
 *
 * @example
 * const result = parseSSM('202001234567');
 * // result.format === 'NEW'
 * // result.registrationYear === 2020
 * // result.isValid === true
 */
export function parseSSM(input: string): SSMParseResult {
  assertString(input, 'SSM');

  const raw = input;
  const errors: SSMError[] = [];
  const parsed = parseFormat(input);

  if (parsed.kind === 'NEW') {
    const yearStr = parsed.normalised.slice(0, 4);
    const year = parseInt(yearStr, 10);

    if (year < NEW_FORMAT_START_YEAR) {
      errors.push({
        code: 'INVALID_YEAR',
        message: `New format SSM numbers must have a registration year of ${NEW_FORMAT_START_YEAR} or later. Got ${year}.`,
      });
    }

    if (year > CURRENT_YEAR) {
      errors.push({
        code: 'INVALID_YEAR',
        message: `Registration year ${year} is in the future.`,
      });
    }

    return {
      raw,
      normalised: parsed.normalised,
      formatted: parsed.normalised,
      isValid: errors.length === 0,
      format: 'NEW',
      entityType: 'SDN_BHD',
      entityTypeDescription: 'Sendirian Berhad',
      registrationYear: year,
      suffix: null,
      errors,
    };
  }

  if (parsed.kind === 'OLD') {
    const { number, suffix } = parsed;
    const formatted = suffix.length > 0 ? `${number}-${suffix}` : number;

    const entry = SUFFIX_MAP[suffix];
    const suffixKnown = entry !== undefined;

    if (!suffixKnown) {
      errors.push({
        code: 'INVALID_SUFFIX',
        message: `Unknown SSM suffix "${suffix}". Expected one of: ${Object.keys(SUFFIX_MAP)
          .filter((k) => k.length > 0)
          .join(', ')}.`,
      });
    }

    const entityType: SSMEntityType = suffixKnown ? entry.entityType : 'UNKNOWN';
    const entityTypeDescription: string = suffixKnown ? entry.description : 'Unknown entity type';

    return {
      raw,
      normalised: parsed.normalised,
      formatted,
      isValid: errors.length === 0,
      format: 'OLD',
      entityType,
      entityTypeDescription,
      registrationYear: null,
      suffix: suffix.length > 0 ? suffix : null,
      errors,
    };
  }

  // UNKNOWN format
  errors.push({
    code: 'INVALID_FORMAT',
    message: `"${input.trim()}" does not match any recognised SSM number format.`,
  });

  return {
    raw,
    normalised: parsed.normalised,
    formatted: parsed.normalised,
    isValid: false,
    format: 'UNKNOWN',
    entityType: 'UNKNOWN',
    entityTypeDescription: 'Unknown entity type',
    registrationYear: null,
    suffix: null,
    errors,
  };
}

/**
 * Quick boolean check for whether an SSM number is valid.
 *
 * @param input - SSM number string
 *
 * @example
 * isValidSSM('202001234567') // true
 * isValidSSM('BADVALUE')     // false
 */
export function isValidSSM(input: string): boolean {
  return parseSSM(input).isValid;
}

/**
 * Returns the SSM format ('OLD', 'NEW', or 'UNKNOWN') for a given input.
 *
 * @param input - SSM number string
 *
 * @example
 * getSSMFormat('202001234567') // 'NEW'
 * getSSMFormat('123456-W')     // 'OLD'
 */
export function getSSMFormat(input: string): SSMFormat {
  return parseSSM(input).format;
}

/**
 * Returns the entity type for an SSM number, or null if the number is invalid.
 *
 * @param input - SSM number string
 *
 * @example
 * getSSMEntityType('123456-W') // 'SDN_BHD'
 */
export function getSSMEntityType(input: string): SSMEntityType | null {
  const result = parseSSM(input);
  if (!result.isValid) return null;
  return result.entityType;
}
