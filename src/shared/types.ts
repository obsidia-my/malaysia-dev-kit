/**
 * Shared types used across malaysia-dev-kit modules.
 */

/** Result shape for any parse operation that can succeed or fail. */
export interface ParseResultBase {
  raw: string;
  isValid: boolean;
}
