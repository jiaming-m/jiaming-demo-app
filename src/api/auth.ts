export const API_CREDENTIAL_HEADER = 'X-API-Key';

export function readCredential(request: Request): string | null {
  return request.headers.get(API_CREDENTIAL_HEADER);
}
