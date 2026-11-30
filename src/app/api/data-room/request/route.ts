import { NextResponse } from 'next/server';
import { signToken } from '@/lib/accessToken';

const clean = (v: unknown, n = 200) => String(v ?? '').trim().slice(0, n);

/**
 * Receives an access request and sends it to the sponsor (DATA_ROOM_WEBHOOK_URL:
 * a Zapier/Make hook, Slack incoming webhook or similar) with a one-click approval link.
 * The investor never sees the approval link.
 */
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const email = clean(b.email, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || b.nda !== 'accepted' || b.ack !== 'accepted') {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const name = clean(b.name);
  const approve = await signToken({ kind: 'approve', email, name, exp: Math.floor(Date.now() / 1000) + 14 * 86400 });
  const origin = new URL(req.url).origin;

  const record = {
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone: clean(b.phone, 40),
    introducedBy: clean(b.introducedBy),
    verification: clean(b.verification),
    ndaAccepted: true,
    notOfferAcknowledged: true,
    approveUrl: `${origin}/api/data-room/approve?t=${encodeURIComponent(approve)}`,
  };

  const hook = process.env.DATA_ROOM_WEBHOOK_URL;
  if (!hook) {
    console.error('DATA_ROOM_WEBHOOK_URL not set; request not delivered', { email });
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record) }).catch(() => null);
  return NextResponse.json({ ok: !!r?.ok }, { status: r?.ok ? 200 : 502 });
}
