/**
 * Whether an SSM number uses the old pre-2017 or new 2017+ format.
 */
export type SSMFormat = 'OLD' | 'NEW' | 'UNKNOWN';

/**
 * The type of business entity represented by an SSM registration number.
 */
export type SSMEntityType =
  | 'SDN_BHD'
  | 'BHD'
  | 'LLP'
  | 'ENTERPRISE'
  | 'KOPERASI'
  | 'PERSATUAN'
  | 'UNKNOWN';

/**
 * Error codes for SSM parsing and validation failures.
 */
export type SSMErrorCode =
  | 'INVALID_FORMAT'
  | 'INVALID_LENGTH'
  | 'INVALID_YEAR'
  | 'INVALID_SUFFIX'
  | 'INVALID_CHARACTERS';

/**
 * A single validation error returned in the SSM parse result.
 */
export interface SSMError {
  code: SSMErrorCode;
  message: string;
}

/**
 * Full structured result of parsing a Malaysian SSM company registration number.
 *
 * @example
 * const result = parseSSM('202001234567');
 * result.isValid           // true
 * result.format            // 'NEW'
 * result.registrationYear  // 2020
 */
export interface SSMParseResult {
  /** Original input as provided. */
  raw: string;
  /** Cleaned and uppercased. */
  normalised: string;
  /** Consistently formatted with dashes. */
  formatted: string;
  isValid: boolean;
  format: SSMFormat;
  entityType: SSMEntityType;
  /** Human-readable entity description e.g. "Sendirian Berhad". */
  entityTypeDescription: string;
  /** Registration year — available from new format only. */
  registrationYear: number | null;
  /** Old format suffix e.g. "W", null for new format. */
  suffix: string | null;
  errors: SSMError[];
}
