export const CLIENT_TIMEOUT_SECONDS = 45;
export const CLIENT_MAX_RETRIES = 3;
export const CLIENT_CREDENTIAL_HEADER = 'X-Client-Key';

export async function request(path: string, credential: string): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= CLIENT_MAX_RETRIES; attempt++) {
    try {
      return await fetch(path, {
        headers: { [CLIENT_CREDENTIAL_HEADER]: credential },
        signal: AbortSignal.timeout(CLIENT_TIMEOUT_SECONDS * 1000),
      });
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
