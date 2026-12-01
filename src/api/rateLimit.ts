export const RATE_LIMIT_PER_MINUTE = 240;

export function isRateLimited(requestsInLastMinute: number): boolean {
  return requestsInLastMinute > RATE_LIMIT_PER_MINUTE;
}

export function rateLimitResponse(): Response {
  return new Response('Too Many Requests', { status: 429 });
}
