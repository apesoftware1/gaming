import { ApiError } from '../api/ApiError';
import { readPayableSettlement } from './readPayableSettlement';

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

/**
 * Polls the payable until it leaves the pending state. The webhook can lag the
 * browser redirect by a few seconds, so a single read would report a false
 * "still pending". A 429 is waited out using the backend's own retryAfterSeconds
 * and is not counted as an attempt, so throttling cannot silently shorten the
 * window. Throttled waits are themselves bounded, otherwise a persistent 429
 * would loop forever. Returning `pending` after the final attempt tells the
 * caller to render an honest "unconfirmed" state.
 */
export const pollUntilSettled = async ({
  payableType,
  payableId,
  intervalMilliseconds = 3000,
  maxAttempts = 10,
  maxThrottledWaits = 5,
}) => {
  let attempt = 0;
  let throttledWaits = 0;

  while (attempt < maxAttempts) {
    try {
      const settlement = await readPayableSettlement(payableType, payableId);
      attempt += 1;
      if (settlement.state !== 'pending') return settlement;
    } catch (error) {
      if (error instanceof ApiError && error.statusCode === 429) {
        if (throttledWaits >= maxThrottledWaits) return { state: 'pending', payable: null };
        throttledWaits += 1;
        await wait((error.details?.retryAfterSeconds ?? 5) * 1000);
        continue;
      }
      throw error;
    }
    await wait(intervalMilliseconds);
  }

  return { state: 'pending', payable: null };
};
