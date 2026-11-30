'use client';

import React, { useEffect, useRef } from 'react';
import type { SceneConfig } from '@/config/scenes.manifest';

/** Plays a scene video, fires its sensory cue once per scene, and always shows the disclosure. */
export const ScenePlayer: React.FC<{ scene: SceneConfig }> = ({ scene }) => {
  const firedFor = useRef<string | null>(null);

  useEffect(() => { firedFor.current = null; }, [scene.id]);

  const onTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const trig = scene.sensoryTrigger;
    if (!trig || firedFor.current === scene.id) return;
    if (e.currentTarget.currentTime >= trig.triggerAtSecond) {
      firedFor.current = scene.id;
      fetch('/api/sensory-dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sceneId: scene.id, profileId: trig.profileId, action: 'spritz' }),
      }).catch(() => {});
    }
  };

  return (
    <section aria-label={scene.title} className="relative w-full bg-[#14201B]">
      <video
        key={scene.id}
        src={scene.media.videoUrl}
        poster={scene.media.posterUrl}
        autoPlay
        muted
        playsInline
        controls
        onTimeUpdate={onTimeUpdate}
        className="w-full aspect-video"
      />
      <div className="px-6 lg:px-12 py-8 grid lg:grid-cols-2 gap-8 text-[#C9D3CC]">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C9A36A]">{scene.sceneCode} · {scene.pillar}</p>
          <h2 className="text-3xl font-light text-[#F6F3EC] mt-2">{scene.title}</h2>
          <p className="mt-1 text-neutral-400">{scene.subtitle}</p>
          <p className="mt-4 leading-relaxed">{scene.narrative}</p>
        </div>
        <dl className="grid grid-cols-2 gap-px bg-white/10 self-start">
          {scene.specs.map((s) => (
            <div key={s.label} className="bg-[#14201B] p-4">
              <dt className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">{s.label}</dt>
              <dd className="text-[#F6F3EC]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="lg:col-span-2 text-xs text-neutral-500">{scene.disclosure}</p>
      </div>
    </section>
  );
};
