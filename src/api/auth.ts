export const API_CREDENTIAL_HEADER = 'X-Client-Key';

export function readCredential(request: Request): string | null {
  return request.headers.get(API_CREDENTIAL_HEADER);
}
