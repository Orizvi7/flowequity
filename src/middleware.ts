import { NextResponse, type NextRequest } from 'next/server';
import { ACCESS_COOKIE, verifyToken } from '@/lib/accessToken';

export async function middleware(req: NextRequest) {
  const p = await verifyToken(req.cookies.get(ACCESS_COOKIE)?.value, 'access');
  if (!p) return NextResponse.redirect(new URL('/data-room', req.url));
  const res = NextResponse.next();
  res.headers.set('Cache-Control', 'no-store');
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('x-dr-viewer', p.email); // read by the vault page for watermarking
  return res;
}

export const config = { matcher: ['/data-room/vault/:path*'] };
