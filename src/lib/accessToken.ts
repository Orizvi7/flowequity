// HMAC-signed tokens (Web Crypto, works in Edge middleware and Node routes).
// Format: base64url(JSON payload) + "." + base64url(HMAC-SHA256 signature)

export type TokenKind = 'approve' | 'access';
export interface TokenPayload {
  kind: TokenKind;
  email: string;
  name?: string;
  exp: number; // unix seconds
}

const enc = new TextEncoder();
const b64u = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

function secret(): string {
  const s = process.env.DATA_ROOM_SECRET;
  if (!s || s.length < 32) throw new Error('DATA_ROOM_SECRET must be set (32+ characters)');
  return s;
}

async function key() {
  return crypto.subtle.importKey('raw', enc.encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

export async function signToken(p: TokenPayload): Promise<string> {
  const body = b64u(enc.encode(JSON.stringify(p)));
  const sig = await crypto.subtle.sign('HMAC', await key(), enc.encode(body));
  return `${body}.${b64u(sig)}`;
}

export async function verifyToken(token: string | undefined, kind: TokenKind): Promise<TokenPayload | null> {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify('HMAC', await key(), unb64u(sig), enc.encode(body));
    if (!ok) return null;
    const p = JSON.parse(new TextDecoder().decode(unb64u(body))) as TokenPayload;
    if (p.kind !== kind || p.exp < Date.now() / 1000) return null;
    return p;
  } catch {
    return null;
  }
}

export const ACCESS_COOKIE = 'senderos_dr';
