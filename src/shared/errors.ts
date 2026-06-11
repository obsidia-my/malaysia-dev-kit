/**
 * Base error class for all malaysia-dev-kit errors.
 *
 * @example
 * throw new MalaysiaDevKitError('Invalid IC number', 'INVALID_FORMAT', 'MYKAD');
 */
export class MalaysiaDevKitError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly module: 'MYKAD' | 'SSM' | 'ADDRESS',
  ) {
    super(message);
    this.name = 'MalaysiaDevKitError';
  }
}
