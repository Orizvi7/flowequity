'use client';

import React, { useState } from 'react';

const VERIFY_OPTIONS = [
  'Letter from my CPA, attorney, registered investment adviser or broker-dealer',
  'Review of my tax returns or brokerage statements by the sponsor’s verifier',
  'I am an entity and will provide entity documents',
];

export default function DataRoomRequest() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch('/api/data-room/request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).catch(() => null);
    setState(r?.ok ? 'sent' : 'error');
  }

  return (
    <main className="min-h-screen bg-[#14201B] text-[#C9D3CC] px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C9A36A]">1 Senderos Canyon · Prospective partner data room</p>
        <h1 className="text-4xl font-light text-[#F6F3EC] mt-2 mb-4">Request data room access</h1>
        <p className="mb-8 leading-relaxed">
          The data room holds the offering memorandum, subscription documents, the title and diligence file and the financial model.
          Access is granted by the sponsor after you accept the confidentiality terms. Investment is open only to U.S. accredited
          investors whose status is verified before any subscription is accepted.
        </p>

        {state === 'sent' ? (
          <p role="status" className="border border-[#C9A36A]/40 p-6 text-[#F6F3EC]">
            Thank you. The sponsor will review your request and send your access link by email.
          </p>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            {[
              ['name', 'Full name', 'text', 'name'],
              ['email', 'Email', 'email', 'email'],
              ['phone', 'Phone', 'tel', 'tel'],
              ['introducedBy', 'Introduced by', 'text', 'off'],
            ].map(([n, l, t, ac]) => (
              <label key={n} className="block">
                <span className="block text-sm mb-1">{l}</span>
                <input name={n} type={t} autoComplete={ac} required={n !== 'introducedBy'} className="w-full bg-black/30 border border-white/20 px-3 py-2 text-[#F6F3EC]" />
              </label>
            ))}

            <fieldset>
              <legend className="text-sm mb-2">How will you verify accredited status? (Required before you can invest, not to view documents)</legend>
              {VERIFY_OPTIONS.map((o, i) => (
                <label key={o} className="flex gap-3 items-start mb-2">
                  <input type="radio" name="verification" value={o} required defaultChecked={i === 0} className="mt-1" />
                  <span className="text-sm">{o}</span>
                </label>
              ))}
            </fieldset>

            <label className="flex gap-3 items-start">
              <input type="checkbox" name="nda" value="accepted" required className="mt-1" />
              <span className="text-sm">
                I will keep the data room contents confidential and use them only to evaluate this investment, and I will not
                copy or forward them without the sponsor’s written consent.
              </span>
            </label>
            <label className="flex gap-3 items-start">
              <input type="checkbox" name="ack" value="accepted" required className="mt-1" />
              <span className="text-sm">
                I understand this is not an offer to sell securities, that offers are made only by the private placement memorandum,
                and that the property is not yet owned or under option by the sponsor.
              </span>
            </label>

            <button type="submit" disabled={state === 'sending'} className="px-6 py-3 bg-[#C9A36A] text-[#14201B] font-semibold disabled:opacity-60">
              {state === 'sending' ? 'Sending…' : 'Request access'}
            </button>
            {state === 'error' && <p role="alert" className="text-sm text-red-300">Something went wrong. Please try again or call (424) 630-4393.</p>}
          </form>
        )}
      </div>
    </main>
  );
}
