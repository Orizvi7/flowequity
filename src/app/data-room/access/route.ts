import { NextResponse } from 'next/server';
import { ACCESS_COOKIE, verifyToken } from '@/lib/accessToken';

/** Investor's access link: sets the data-room cookie and opens the vault. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const t = url.searchParams.get('t') ?? undefined;
  const p = await verifyToken(t, 'access');
  if (!p) return NextResponse.redirect(new URL('/data-room?expired=1', url.origin));
  const res = NextResponse.redirect(new URL('/data-room/vault', url.origin));
  res.cookies.set(ACCESS_COOKIE, t!, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/data-room',
    maxAge: Math.max(0, p.exp - Math.floor(Date.now() / 1000)),
  });
  return res;
}
