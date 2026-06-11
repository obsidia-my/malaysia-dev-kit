import { assertString } from '../shared/utils';
import { parseSSM } from './parser';

/**
 * Normalises an SSM number to a consistent formatted string.
 * Old format: `NUMBER-SUFFIX` (uppercase). New format: 12 digits, no dashes.
 * Returns the input unchanged if the format is unrecognised.
 *
 * @param input - SSM number string
 *
 * @example
 * normaliseSSM('123456w')      // '123456-W'
 * normaliseSSM('202001234567') // '202001234567'
 */
export function normaliseSSM(input: string): string {
  assertString(input, 'SSM');
  return parseSSM(input).formatted;
}
