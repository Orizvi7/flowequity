'use client';

import React, { useCallback, useRef, useState } from 'react';

interface MasterPlanComparisonProps {
  sceneCode?: string;
  rawLandImage: string;
  rawLandLabel?: string;
  masterPlanImage: string;
  masterPlanLabel?: string;
  onSensoryTrigger?: (profileId: string) => void;
}

export const MasterPlanComparison: React.FC<MasterPlanComparisonProps> = ({
  sceneCode = 'SCENE 01',
  rawLandImage,
  rawLandLabel = '1 SENDEROS CANYON // 263.89 ACRES TODAY',
  masterPlanImage,
  masterPlanLabel = 'PROPOSED ENCLAVE // CONCEPT ONLY',
  onSensoryTrigger,
}) => {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 2));
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 2));
    if (e.key === 'Home') setPos(0);
    if (e.key === 'End') setPos(100);
  };

  return (
    <section
      ref={ref}
      aria-label="1 Senderos Canyon: land today compared with the proposed enclave concept"
      className="relative w-full h-screen bg-[#14201B] overflow-hidden select-none"
    >
      <header className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-6 lg:px-12 py-6 pointer-events-none">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-black/60 border border-white/15 rounded-full text-[11px] font-mono tracking-[0.2em] text-white uppercase">
            {sceneCode}
          </span>
          <span className="hidden sm:inline text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase">
            Bel Air, CA 90077 · APNs 4377-002-004 · 4378-003-004 · 4378-011-015
          </span>
        </div>
        {onSensoryTrigger && (
          <button
            type="button"
            onClick={() => onSensoryTrigger('coastal-sage-cedar')}
            className="pointer-events-auto px-4 py-1.5 bg-amber-950/50 hover:bg-amber-900/60 border border-amber-400/30 rounded-full text-[11px] tracking-[0.2em] text-amber-200 uppercase transition"
          >
            Sync Sensory Cue
          </button>
        )}
      </header>

      {/* Base layer: proposed enclave concept */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={masterPlanImage} alt="Illustrative concept of the proposed 17-lot estate enclave" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
      <div className="absolute top-24 right-6 lg:right-12 z-10 transition-opacity" style={{ opacity: pos < 85 ? 1 : 0 }}>
        <span className="px-4 py-2 bg-amber-950/60 border border-amber-400/30 text-[11px] font-mono tracking-[0.22em] text-amber-200 uppercase">
          {masterPlanLabel}
        </span>
      </div>

      {/* Clipped layer: land today */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={rawLandImage} alt="Illustrative topography of the 263.89-acre site today" className="w-full h-full object-cover pointer-events-none" />
        <div className="absolute top-24 left-6 lg:left-12 z-10 transition-opacity" style={{ opacity: pos > 15 ? 1 : 0 }}>
          <span className="px-4 py-2 bg-black/60 border border-white/15 text-[11px] font-mono tracking-[0.22em] text-neutral-300 uppercase">
            {rawLandLabel}
          </span>
        </div>
      </div>

      {/* Divider + handle (keyboard-operable slider) */}
      <div
        className="absolute inset-y-0 z-20 flex items-center justify-center cursor-ew-resize touch-none"
        style={{ left: `${pos}%`, transform: 'translateX(-50%)', width: 48 }}
        onPointerDown={(e) => { setDragging(true); e.currentTarget.setPointerCapture(e.pointerId); update(e.clientX); }}
        onPointerMove={(e) => dragging && update(e.clientX)}
        onPointerUp={(e) => { setDragging(false); e.currentTarget.releasePointerCapture(e.pointerId); }}
      >
        <div className="absolute inset-y-0 left-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-amber-300 to-transparent" />
        <div
          role="slider"
          tabIndex={0}
          onKeyDown={onKey}
          aria-label="Compare land today with the proposed concept"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          className={`relative w-12 h-12 rounded-full bg-[#14201B]/90 border border-amber-300/50 text-amber-200 flex items-center justify-center shadow-2xl transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${dragging ? 'scale-110' : 'hover:scale-105'}`}
        >
          <span aria-hidden className="text-lg">⇆</span>
        </div>
      </div>

      <div className="absolute bottom-8 inset-x-6 lg:inset-x-12 z-20 pointer-events-none flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-xl bg-black/65 border border-white/10 p-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-amber-200/90 block mb-1">1 Senderos Canyon · Bel Air</span>
          <h2 className="text-2xl lg:text-3xl font-light tracking-tight text-white mb-2">The land today, and the proposed enclave</h2>
          <p className="text-xs lg:text-sm text-neutral-300 font-light leading-relaxed">
            Drag the line to compare the raw, un-entitled canyon with a conceptual 17-lot estate enclave on the canyon floor.
            The layout is illustrative; lots exist only after the City approves a tract map and certifies a CEQA EIR.
          </p>
        </div>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {[
            ['Gross Acres', '263.89'],
            ['Zoning', 'LARE40'],
            ['Proposed Lots', '17'],
            ['Open Space', '85–90%'],
          ].map(([k, v]) => (
            <div key={k} className="bg-black/75 px-5 py-3">
              <dt className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">{k}</dt>
              <dd className="text-base font-light text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
