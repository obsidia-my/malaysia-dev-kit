import { MalaysiaDevKitError } from './errors';

/**
 * Strips all whitespace and dashes from a string, leaving only alphanumeric characters.
 *
 * @example
 * stripFormatting('900101-14-1234') // '900101141234'
 */
export function stripFormatting(input: string): string {
  return input.replace(/[\s-]/g, '');
}

/**
 * Checks whether a string contains only digit characters.
 *
 * @example
 * isAllDigits('123456') // true
 * isAllDigits('12345A') // false
 */
export function isAllDigits(input: string): boolean {
  return /^\d+$/.test(input);
}

/**
 * Pads a numeric string to a given length with leading zeros.
 *
 * @example
 * padLeft('1234', 5) // '01234'
 */
export function padLeft(input: string, length: number): string {
  return input.padStart(length, '0');
}

/**
 * Asserts that an input is a non-null string, throwing a MalaysiaDevKitError
 * for programmer errors (passing null/undefined where a string is required).
 */
export function assertString(
  input: unknown,
  module: 'MYKAD' | 'SSM' | 'ADDRESS',
): asserts input is string {
  if (typeof input !== 'string') {
    throw new MalaysiaDevKitError(
      `Expected a string but received ${typeof input}`,
      'INVALID_INPUT_TYPE',
      module,
    );
  }
}
