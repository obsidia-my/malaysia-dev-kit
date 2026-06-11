import { assertString } from '../shared/utils';
import { ABBREVIATION_MAP, STANDALONE_ABBREVIATION_MAP } from './data/abbreviations';
import { STATE_NORMALISATION_MAP } from './data/states';
import type { AddressWarning } from './types';

/**
 * Expands common Malaysian address abbreviations in a string.
 * Returns the expanded string and a list of warnings describing changes made.
 *
 * @example
 * expandAbbreviations('Jln Ampang, Tmn Kerinchi')
 * // { result: 'Jalan Ampang, Taman Kerinchi', warnings: [...] }
 */
export function expandAbbreviations(input: string): {
  result: string;
  warnings: AddressWarning[];
} {
  const warnings: AddressWarning[] = [];
  let result = input;

  for (const [abbr, full] of Object.entries(ABBREVIATION_MAP)) {
    const re = new RegExp(`\\b${abbr}\\b`, 'g');
    const replaced = result.replace(re, full);
    if (replaced !== result) {
      warnings.push({
        code: 'ABBREVIATION_EXPANDED',
        message: `Expanded abbreviation "${abbr}" to "${full}"`,
        original: abbr,
        corrected: full,
      });
      result = replaced;
    }
  }

  for (const [abbr, full] of Object.entries(STANDALONE_ABBREVIATION_MAP)) {
    const re = new RegExp(`(?<![A-Za-z])${abbr}(?![A-Za-z])`, 'g');
    const replaced = result.replace(re, full);
    if (replaced !== result) {
      warnings.push({
        code: 'ABBREVIATION_EXPANDED',
        message: `Expanded abbreviation "${abbr}" to "${full}"`,
        original: abbr,
        corrected: full,
      });
      result = replaced;
    }
  }

  return { result, warnings };
}

/**
 * Normalises a state name to its canonical form.
 * Returns the canonical name and a warning if normalisation occurred.
 *
 * @example
 * normaliseStateName('Penang')
 * // { result: 'Pulau Pinang', warning: { ... } }
 */
export function normaliseStateName(state: string): {
  result: string;
  warning: AddressWarning | null;
} {
  const canonical = STATE_NORMALISATION_MAP[state];
  if (canonical !== undefined && canonical !== state) {
    return {
      result: canonical,
      warning: {
        code: 'STATE_NAME_NORMALISED',
        message: `State name "${state}" normalised to "${canonical}"`,
        original: state,
        corrected: canonical,
      },
    };
  }
  return { result: state, warning: null };
}

/**
 * Normalises a raw Malaysian address string — expands abbreviations, normalises
 * state names, and returns a clean comma-separated address string.
 *
 * @param input - Raw address string
 *
 * @example
 * normaliseAddress('No. 5, Jln Ampang, Tmn Ampang, 55000 KL, Selangor')
 * // 'No. 5, Jalan Ampang, Taman Ampang, 55000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur'
 */
export function normaliseAddress(input: string): string {
  assertString(input, 'ADDRESS');
  const { result: expanded } = expandAbbreviations(input.trim());
  const parts = expanded.split(/[,\n]/).map((p) => p.trim()).filter((p) => p.length > 0);
  const normalisedParts = parts.map((part) => {
    const { result } = normaliseStateName(part);
    return result;
  });
  return normalisedParts.join(', ');
}

/**
 * Formats address fields into a single comma-separated address string.
 * Omits null/undefined fields.
 *
 * @example
 * formatAddress({ unit: 'No. 5', street: 'Jalan Ampang', postcode: '55000', state: 'Wilayah Persekutuan Kuala Lumpur' })
 * // 'No. 5, Jalan Ampang, 55000, Wilayah Persekutuan Kuala Lumpur'
 */
export function formatAddress(parts: {
  unit?: string | null;
  floor?: string | null;
  building?: string | null;
  block?: string | null;
  street?: string | null;
  area?: string | null;
  section?: string | null;
  city?: string | null;
  state?: string | null;
  postcode?: string | null;
  country?: string;
}): string {
  const cityLine =
    parts.postcode !== null && parts.postcode !== undefined
      ? `${parts.postcode} ${parts.city ?? ''}`.trim()
      : (parts.city ?? null);

  const fields: (string | null | undefined)[] = [
    parts.unit,
    parts.floor,
    parts.building,
    parts.block,
    parts.street,
    parts.area,
    parts.section,
    cityLine,
    parts.state,
    parts.country ?? 'Malaysia',
  ];

  return fields
    .filter((f): f is string => typeof f === 'string' && f.trim().length > 0)
    .join(', ');
}
