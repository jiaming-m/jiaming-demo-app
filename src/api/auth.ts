import { CREDENTIAL_HEADER } from '../../lib/credentials';

export function readCredential(request: Request): string | null {
  return request.headers.get(CREDENTIAL_HEADER)?.trim().slice(0, 257) || null;
}
