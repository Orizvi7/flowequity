import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ACCESS_COOKIE, verifyToken } from '@/lib/accessToken';

export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false, follow: false } };

// Point each href at private storage (e.g. short-lived signed URLs from Vercel Blob,
// S3 or the Flow Equity VDR). Never put the files in /public.
const DOCUMENTS = [
  { group: 'Offering', title: 'Private Placement Memorandum — Senderos Sovereign 10-Acre Land Fund, LP', href: process.env.DR_DOC_PPM },
  { group: 'Offering', title: 'Subscription Agreement and Accredited Investor Verification', href: process.env.DR_DOC_SUBSCRIPTION },
  { group: 'Offering', title: 'SCG Bel Air GP, LLC Class B Joinder and Parcel Reservation Agreement', href: process.env.DR_DOC_JOINDER },
  { group: 'Property', title: 'Acquisition Due Diligence & Land-Use Brief', href: process.env.DR_DOC_DILIGENCE },
  { group: 'Property', title: 'APN title package (3 parcels)', href: process.env.DR_DOC_TITLE },
  { group: 'Financial', title: 'Financial model and residual land value analysis', href: process.env.DR_DOC_MODEL },
  { group: 'Financial', title: 'Startup budget and use of proceeds', href: process.env.DR_DOC_BUDGET },
];

export default async function Vault() {
  const p = await verifyToken((await cookies()).get(ACCESS_COOKIE)?.value, 'access');
  if (!p) redirect('/data-room');
  const groups = [...new Set(DOCUMENTS.map((d) => d.group))];

  return (
    <main className="min-h-screen bg-[#14201B] text-[#C9D3CC] px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C9A36A]">Confidential · prepared for {p.email}</p>
        <h1 className="text-4xl font-light text-[#F6F3EC] mt-2 mb-6">1 Senderos Canyon data room</h1>
        <p className="mb-10 text-sm leading-relaxed">
          These materials are confidential and provided only to evaluate this investment. Not an offer to sell securities; offers are
          made only by the private placement memorandum. Subscriptions are accepted only after accredited-investor verification.
        </p>
        {groups.map((g) => (
          <section key={g} className="mb-8">
            <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[#C9A36A] mb-3">{g}</h2>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {DOCUMENTS.filter((d) => d.group === g).map((d) => (
                <li key={d.title} className="py-3 flex justify-between gap-4">
                  <span className="text-[#F6F3EC]">{d.title}</span>
                  {d.href ? (
                    <a href={d.href} target="_blank" rel="noopener noreferrer" className="text-[#C9A36A] underline shrink-0">Open</a>
                  ) : (
                    <span className="text-neutral-500 shrink-0">Coming soon</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="text-xs text-neutral-500">Questions: Omar Ali Rizvi, Managing Principal · (424) 630-4393</p>
      </div>
    </main>
  );
}
