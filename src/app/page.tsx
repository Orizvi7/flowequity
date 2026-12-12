import Link from 'next/link';
import { SENDEROS_SCENES } from '@/config/scenes.manifest';
import { MasterPlanComparison } from '@/components/MasterPlanComparison';
import { MasterPlanMap } from '@/components/MasterPlanMap';
import { ScenePlayer } from '@/components/ScenePlayer';
import { SiteFlyover } from '@/components/SiteFlyover';

const NOT_AN_OFFER =
  'Not an offer to sell, or a solicitation of an offer to buy, any security. Offers are made only by the private placement memorandum, to verified U.S. accredited investors under Rule 506(c).';

export default function Home() {
  const land = SENDEROS_SCENES[0];
  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 lg:px-12 py-5 bg-gradient-to-b from-[#14201B] to-transparent">
        <span className="font-display text-xl tracking-[0.2em] text-[#F6F3EC]">1 SENDEROS CANYON</span>
        <div className="flex gap-6 text-[11px] uppercase tracking-[0.25em]">
          <a href="#land" className="hover:text-[#C9A36A]">The Land</a>
          <a href="#flyover" className="hover:text-[#C9A36A]">Flyover</a>
          <a href="#enclave" className="hover:text-[#C9A36A]">The Enclave</a>
          <a href="#round" className="hover:text-[#C9A36A]">Founding Round</a>
          <Link href="/data-room" className="text-[#C9A36A]">Data Room</Link>
        </div>
      </nav>

      <header className="relative h-screen overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={land.media.rawSiteImage} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14201B] via-[#14201B]/40 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-end px-6 lg:px-12 pb-20 max-w-5xl">
          <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#C9A36A] mb-4">Bel Air, Los Angeles · 90077</p>
          <h1 className="text-5xl lg:text-8xl font-medium text-[#F6F3EC] leading-none">1 Senderos Canyon</h1>
          <p className="mt-6 text-lg lg:text-xl max-w-2xl">
            Bel Air’s largest remaining private landholding: 263.89 acres of canyon, and a proposed enclave of 17 estate lots on its floor.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/data-room" className="px-6 py-3 bg-[#C9A36A] text-[#14201B] font-semibold">Request data room access</Link>
            <a href="#land" className="px-6 py-3 border border-white/30 text-[#F6F3EC]">Explore the site</a>
          </div>
        </div>
      </header>

      <div className="bg-[#1E2E27] border-y border-white/10 px-6 lg:px-12 py-4 text-sm">
        <strong className="text-[#F6F3EC]">Important:</strong> The sponsor does not yet own or hold an option on the property; $39,000,000 is the listing’s asking price.
        The land is un-entitled; the enclave layout is conceptual. {NOT_AN_OFFER}
      </div>

      <div id="land">
        <MasterPlanComparison rawLandImage={land.media.rawSiteImage!} masterPlanImage={land.media.masterRenderImage!} />
      </div>

      <section className="px-6 lg:px-12 py-16 grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {[
          ['Zoning', 'LARE40 estate zoning. A hotel, resort or club would need a zone change, a General Plan Amendment and a Conditional Use Permit.'],
          ['Terrain', 'More than 90% of the canyon is too steep or protected to build. Roughly 20–34 net acres lie on the canyon floor and lower benches.'],
          ['Approvals', 'A Vesting Tentative Tract Map and a full CEQA Environmental Impact Report are required before any lot exists.'],
        ].map(([h, t]) => (
          <div key={h} className="border-t-2 border-[#C9A36A] pt-5">
            <h3 className="text-2xl text-[#F6F3EC] mb-2">{h}</h3>
            <p className="text-sm leading-relaxed">{t}</p>
          </div>
        ))}
      </section>

      <div id="flyover"><SiteFlyover /></div>

      <div id="enclave"><MasterPlanMap /></div>

      {SENDEROS_SCENES.slice(1).map((s) => (
        <div key={s.id} id={s.id === 'senderos-founding-round' ? 'round' : undefined}>
          <ScenePlayer scene={s} />
        </div>
      ))}

      <section className="px-6 lg:px-12 py-20 text-center bg-[#1E2E27]">
        <h2 className="text-4xl lg:text-5xl text-[#F6F3EC]">Take a closer look</h2>
        <p className="mt-4 max-w-2xl mx-auto">
          Review the offering memorandum, the title and diligence file and the financial model in the data room. Then speak with your own legal and tax advisers.
        </p>
        <Link href="/data-room" className="inline-block mt-8 px-8 py-3 bg-[#C9A36A] text-[#14201B] font-semibold">Request data room access</Link>
      </section>

      <footer className="px-6 lg:px-12 py-10 text-xs text-neutral-500 space-y-3 max-w-5xl">
        <p>SCG Bel Air GP, LLC (in formation) · Strategy Capital Group · Flow Equity Partners · Omar Ali Rizvi, Managing Principal · (424) 630-4393</p>
        <p>{NOT_AN_OFFER} Investments in un-entitled land are speculative, illiquid and may result in the loss of all capital. Projections, lot counts and layouts are conceptual and not guaranteed. Imagery is illustrative and not a survey or an approved plan.</p>
      </footer>
    </>
  );
}
