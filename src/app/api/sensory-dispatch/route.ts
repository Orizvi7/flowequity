import { NextResponse } from 'next/server';

const ALLOWED_PROFILES = new Set(['coastal-sage-cedar', 'evening-bergamot-amber', 'fresh-cut-grass-pine']);

/** Forwards a scent cue to the venue's diffuser bridge, if one is configured. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || !ALLOWED_PROFILES.has(body.profileId) || body.action !== 'spritz') {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const bridge = process.env.SENSORY_BRIDGE_URL; // e.g. the on-site diffuser hub; unset = no-op
  if (!bridge) return NextResponse.json({ ok: true, dispatched: false });
  const r = await fetch(bridge, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.SENSORY_BRIDGE_TOKEN ?? ''}` },
    body: JSON.stringify({ sceneId: String(body.sceneId).slice(0, 64), profileId: body.profileId, action: 'spritz' }),
  }).catch(() => null);
  return NextResponse.json({ ok: true, dispatched: !!r?.ok });
}
