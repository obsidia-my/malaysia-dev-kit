/**
 * Type of Malaysian identity card based on the birth place code.
 */
export type MyKadType = 'MYKAD' | 'MYKID' | 'MYPR' | 'MYTENTERA' | 'UNKNOWN';

/**
 * Gender derived from the last digit of the IC number.
 */
export type Gender = 'MALE' | 'FEMALE';

/**
 * Error codes for MyKad parsing and validation failures.
 */
export type MyKadErrorCode =
  | 'INVALID_LENGTH'
  | 'INVALID_DATE'
  | 'INVALID_BIRTH_PLACE_CODE'
  | 'INVALID_CHARACTERS'
  | 'INVALID_FORMAT';

/**
 * A single validation error returned in the MyKad parse result.
 */
export interface MyKadError {
  code: MyKadErrorCode;
  message: string;
  field: 'LENGTH' | 'DATE' | 'BIRTH_PLACE' | 'SEQUENCE' | 'FORMAT';
}

/**
 * Full structured result of parsing a Malaysian IC number.
 *
 * @example
 * const result = parseMyKad('900101-14-1234');
 * result.isValid       // true
 * result.gender        // 'MALE'
 * result.type          // 'MYKAD'
 */
export interface MyKadParseResult {
  /** Original input as provided. */
  raw: string;
  /** Cleaned 12-digit string, no dashes. */
  normalised: string;
  /** YYMMDD-PB-XXXG format with dashes. */
  formatted: string;
  isValid: boolean;
  type: MyKadType;
  gender: Gender;
  dateOfBirth: {
    year: number;
    month: number;
    day: number;
    /** DD/MM/YYYY */
    formatted: string;
    /** YYYY-MM-DD */
    iso: string;
  } | null;
  birthPlace: {
    /** e.g. "14" */
    code: string;
    /** e.g. "Wilayah Persekutuan Kuala Lumpur" */
    description: string;
    isMalaysia: boolean;
    isAbroad: boolean;
  } | null;
  errors: MyKadError[];
}
