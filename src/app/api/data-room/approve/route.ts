import { signToken, verifyToken } from '@/lib/accessToken';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

/**
 * Sponsor-only: opening the approval link (sent to the sponsor's webhook) mints a
 * 30-day access link for that investor. The sponsor copies it into an email.
 * Nothing is emailed automatically, so the sponsor decides who gets in.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const p = await verifyToken(url.searchParams.get('t') ?? undefined, 'approve');
  if (!p) return new Response('Approval link is invalid or expired.', { status: 403 });

  const access = await signToken({ kind: 'access', email: p.email, name: p.name, exp: Math.floor(Date.now() / 1000) + 30 * 86400 });
  const link = `${url.origin}/data-room/access?t=${encodeURIComponent(access)}`;
  const html = `<!doctype html><meta charset="utf-8"><title>Access approved</title>
<body style="font-family:system-ui;background:#14201B;color:#F6F3EC;padding:48px;max-width:720px">
<h1 style="font-weight:300">Access approved for ${esc(p.name ?? '')} &lt;${esc(p.email)}&gt;</h1>
<p>Send this link to the investor. It works for 30 days.</p>
<textarea readonly style="width:100%;height:120px">${esc(link)}</textarea>
<p style="color:#C9D3CC">Before accepting any subscription, complete accredited-investor verification (third-party letter or document review) and keep it on file.</p>
</body>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
