/**
 * Produces the Idempotency-Key required by the booking, food-order and
 * tournament-registration create endpoints. Callers must generate one key per
 * user intent and pass it to apiRequest, which reuses it across its 401 retry —
 * a key invented inside the transport would differ on the replay and defeat the
 * purpose. Requires a secure context (https or localhost), which every
 * environment this application runs in satisfies.
 */
export const createIdempotencyKey = () => crypto.randomUUID();
