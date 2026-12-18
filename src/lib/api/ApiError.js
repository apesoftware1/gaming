/**
 * Wraps the backend's single error envelope. Callers must branch on `code`,
 * never on `message` — messages are human-facing and may change between
 * releases. `requestId` is the handle support asks for when correlating a
 * failure, so it is surfaced rather than swallowed.
 */
export class ApiError extends Error {
  constructor(envelope, httpStatus) {
    super(envelope?.message ?? 'Request failed');
    this.name = 'ApiError';
    this.code = envelope?.code ?? 'UNKNOWN';
    this.statusCode = envelope?.statusCode ?? httpStatus ?? 0;
    this.details = envelope?.details ?? {};
    this.requestId = envelope?.requestId ?? null;
  }

  get fieldErrors() {
    return this.code === 'VALIDATION_FAILED' ? this.details.fields : undefined;
  }
}
