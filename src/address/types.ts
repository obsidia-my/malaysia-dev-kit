/**
 * A single entry from the Malaysian postcode dataset.
 */
export interface PostcodeEntry {
  postcode: string;
  city: string;
  state: string;
  stateCode: string;
}

/**
 * Error codes for address validation failures.
 */
export type AddressErrorCode =
  | 'INVALID_POSTCODE'
  | 'POSTCODE_STATE_MISMATCH'
  | 'MISSING_POSTCODE'
  | 'MISSING_STATE';

/**
 * Warning codes for non-fatal address issues.
 */
export type AddressWarningCode =
  | 'ABBREVIATION_EXPANDED'
  | 'STATE_NAME_NORMALISED'
  | 'POSTCODE_PADDED';

/**
 * A non-fatal address validation warning.
 */
export interface AddressWarning {
  code: AddressWarningCode;
  message: string;
  original: string;
  corrected: string;
}

/**
 * A fatal address validation error.
 */
export interface AddressError {
  code: AddressErrorCode;
  message: string;
}

/**
 * Full structured result of parsing a Malaysian address string.
 *
 * @example
 * const result = parseAddress('No. 5, Jln Ampang, 50450 KL');
 * result.street     // 'Jalan Ampang'
 * result.postcode   // '50450'
 * result.state      // 'Wilayah Persekutuan Kuala Lumpur'
 */
export interface AddressParseResult {
  raw: string;
  isValid: boolean;

  unit: string | null;
  floor: string | null;
  building: string | null;
  block: string | null;
  street: string | null;
  area: string | null;
  section: string | null;
  city: string | null;
  state: string | null;
  stateCode: string | null;
  postcode: string | null;
  /** Always "Malaysia" for this library. */
  country: string;

  normalisedLines: string[];
  normalisedSingle: string;

  postcodeValid: boolean;
  postcodeStateMatch: boolean;
  errors: AddressError[];
  warnings: AddressWarning[];
}
