import { assertString, padLeft } from '../shared/utils';
import { POSTCODE_DATA } from './data/postcodes';
import { STATE_NORMALISATION_MAP, VALID_STATES } from './data/states';
import type { PostcodeEntry } from './types';

/**
 * Looks up a Malaysian postcode and returns its entry, or null if not found.
 * Accepts 4-digit postcodes by padding with a leading zero.
 *
 * @param postcode - 5-digit (or 4-digit) postcode string
 *
 * @example
 * validatePostcode('50000') // { postcode: '50000', city: 'Kuala Lumpur', ... }
 * validatePostcode('99999') // null
 */
export function validatePostcode(postcode: string): PostcodeEntry | null {
  assertString(postcode, 'ADDRESS');
  const normalised = padLeft(postcode.trim(), 5);
  return POSTCODE_DATA[normalised] ?? null;
}

/**
 * Returns the canonical state name for a given postcode, or null if unknown.
 *
 * @param postcode - 5-digit postcode string
 *
 * @example
 * getStateFromPostcode('50000') // 'Wilayah Persekutuan Kuala Lumpur'
 */
export function getStateFromPostcode(postcode: string): string | null {
  const entry = validatePostcode(postcode);
  return entry !== null ? entry.state : null;
}

/**
 * Checks whether a postcode matches the expected state.
 * Both direct match and normalised state names are supported.
 *
 * @param postcode - 5-digit postcode string
 * @param state - State name (canonical or variant)
 *
 * @example
 * postcodeMatchesState('50000', 'Wilayah Persekutuan Kuala Lumpur') // true
 * postcodeMatchesState('50000', 'Selangor')                         // false
 */
export function postcodeMatchesState(postcode: string, state: string): boolean {
  assertString(postcode, 'ADDRESS');
  assertString(state, 'ADDRESS');
  const entry = validatePostcode(postcode);
  if (entry === null) return false;
  const canonicalInput = STATE_NORMALISATION_MAP[state] ?? state;
  return entry.state === canonicalInput;
}

/**
 * Returns true if the given string is a recognised canonical Malaysian state name.
 *
 * @param state - State name string
 *
 * @example
 * isValidState('Selangor')                          // true
 * isValidState('Wilayah Persekutuan Kuala Lumpur')  // true
 * isValidState('Some Unknown Place')                // false
 */
export function isValidState(state: string): boolean {
  return VALID_STATES.has(state);
}
