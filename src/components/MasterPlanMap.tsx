'use client';

import React, { useState } from 'react';
import { LOTS, LOT_SIZE_PCT, SITE_FACTS, type LotPin } from '@/config/parcels';

/**
 * Clickable parcel map over the illustrative concept plan.
 * Positions are schematic: not a survey, tract map, or approved layout.
 */
export const MasterPlanMap: React.FC<{ image?: string }> = ({
  image = '/media/scenes/01-raw-canyon-topography.webp',
}) => {
  const [active, setActive] = useState<LotPin | null>(null);
  const [filter, setFilter] = useState<'all' | 'founding'>('all');

  const shown = LOTS.filter((l) => filter === 'all' || l.founding);

  return (
    <section aria-label="Proposed enclave parcel map" className="bg-[#14201B] text-[#C9D3CC] px-6 lg:px-12 py-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C9A36A] mb-2">Proposed enclave · illustrative</p>
        <h2 className="text-3xl lg:text-5xl font-light text-[#F6F3EC] mb-4">17 proposed lots on the canyon floor</h2>
        <p className="max-w-3xl text-sm lg:text-base mb-6">
          Select a lot for details. Bronze lots are the five 2.00-acre founding parcels (S-1 to S-5) offered in the founding round.
          The layout is schematic, from a conceptual site-yield study. No lot exists until the City approves a tract map.
        </p>

        <div role="group" aria-label="Filter lots" className="flex gap-2 mb-4">
          {(['all', 'founding'] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => { setFilter(f); setActive(null); }}
              className={`px-4 py-1.5 text-xs uppercase tracking-[0.2em] border ${filter === f ? 'border-[#C9A36A] text-[#C9A36A]' : 'border-white/20 text-neutral-400'}`}
            >
              {f === 'all' ? 'All 17 lots' : 'Founding parcels'}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="relative w-full aspect-video overflow-hidden border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="Illustrative topography of 1 Senderos Canyon with the site outline" className="absolute inset-0 w-full h-full object-cover" />
            {shown.map((lot) => {
              const size = lot.founding ? LOT_SIZE_PCT.founding : LOT_SIZE_PCT.other;
              const isActive = active?.id === lot.id;
              const label = lot.founding ? `Founding parcel S-${lot.founding}` : `Proposed lot ${lot.id}`;
              return (
                <button
                  key={lot.id}
                  type="button"
                  aria-label={label}
                  aria-pressed={isActive}
                  onClick={() => setActive(lot)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-md border-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    lot.founding ? 'border-[#C9A36A] bg-[#C9A36A]/40' : 'border-[#C9D3CC] bg-[#C9D3CC]/15'
                  } ${isActive ? 'scale-110 ring-2 ring-white' : 'hover:scale-105'}`}
                  style={{ left: `${lot.x}%`, top: `${lot.y}%`, width: `${size}%`, aspectRatio: '1 / 1' }}
                >
                  {lot.founding && <span className="text-[10px] font-semibold text-white">S-{lot.founding}</span>}
                </button>
              );
            })}
            <p className="absolute bottom-2 left-3 text-[10px] text-neutral-400">Illustrative layout, not a survey or approved plan</p>
          </div>

          <aside aria-live="polite" className="border border-white/10 p-6 bg-black/30">
            {active ? (
              <>
                <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C9A36A] mb-2">
                  {active.founding ? `Founding parcel S-${active.founding}` : `Proposed lot ${active.id}`}
                </p>
                <dl className="space-y-3 text-sm">
                  <div><dt className="text-neutral-400">Status</dt><dd className="text-[#F6F3EC]">Conceptual. Not entitled or recorded.</dd></div>
                  <div><dt className="text-neutral-400">Size</dt><dd className="text-[#F6F3EC]">{active.founding ? '2.00 acres (target)' : 'To be set by the tract map'}</dd></div>
                  <div><dt className="text-neutral-400">Availability</dt><dd className="text-[#F6F3EC]">{active.founding ? 'Founding round, one per $1,000,000 unit' : 'Not offered now; possible later sale as a finished pad'}</dd></div>
                  <div><dt className="text-neutral-400">Becomes a lot when</dt><dd className="text-[#F6F3EC]">The land is bought, the CEQA EIR is certified and the City approves the Vesting Tentative Tract Map.</dd></div>
                </dl>
              </>
            ) : (
              <dl className="space-y-3 text-sm">
                <div><dt className="text-neutral-400">Site</dt><dd className="text-[#F6F3EC]">{SITE_FACTS.grossAcres} gross acres · 3 APNs</dd></div>
                <div><dt className="text-neutral-400">Zoning</dt><dd className="text-[#F6F3EC]">{SITE_FACTS.zoning}</dd></div>
                <div><dt className="text-neutral-400">Net buildable</dt><dd className="text-[#F6F3EC]">{SITE_FACTS.netBuildableAcres} acres</dd></div>
                <div><dt className="text-neutral-400">Asking price</dt><dd className="text-[#F6F3EC]">$39,000,000 · not under contract</dd></div>
                <p className="text-xs text-neutral-500 pt-2">Source: {SITE_FACTS.sources}</p>
              </dl>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};
