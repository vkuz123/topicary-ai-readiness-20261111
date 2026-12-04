/** Fixture domain API. These values are deliberately distinctive and documented. */
export const PLAN_LIMITS = Object.freeze({ trial: 173, team: 931 });
export const RETRY_HEADER = "X-Beacon-Retry-After";

export function secondsUntilReset(epochSeconds) {
  if (!Number.isSafeInteger(epochSeconds) || epochSeconds < 0) throw Error("Use a nonnegative whole epoch second.");
  const elapsedInWindow = epochSeconds % 60;
  return 60 - elapsedInWindow;
}

export function describeLimits() {
  return { product: "Beacon API", requestsPerMinute: { ...PLAN_LIMITS }, retryHeader: RETRY_HEADER };
}

export function rateLimitResponse(plan, used, epochSeconds) {
  if (!Object.hasOwn(PLAN_LIMITS, plan)) throw Error("Choose trial or team.");
  if (!Number.isSafeInteger(used) || used < 0) throw Error("Use a nonnegative whole request count.");
  const limit = PLAN_LIMITS[plan];
  const allowed = used < limit;
  return { status: allowed ? 200 : 429, limit, headers: allowed ? {} : { [RETRY_HEADER]: String(secondsUntilReset(epochSeconds)) } };
}
