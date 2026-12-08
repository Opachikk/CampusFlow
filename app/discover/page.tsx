'use client';

import { Link } from 'next-view-transitions';
import { useState } from 'react';
import { CATEGORIES, CLUBS, sortEvents } from '@/lib/data';
import { useApp } from '@/lib/store';
import { SearchIcon } from '@/components/Icons';
import { ClubMark, EventRow, SectionHeader, cn } from '@/components/ui';

export default function Discover() {
  const { events: all } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const query = q.trim().toLowerCase();
  const filtering = query !== '' || cat !== 'All';

  const events = sortEvents(
    all.filter(
      (e) =>
        (cat === 'All' || e.category === cat) &&
        (query === '' || [e.title, e.location, e.tag, e.category].join(' ').toLowerCase().includes(query)),
    ),
  );
  const clubs = CLUBS.filter(
    (c) =>
      (cat === 'All' || c.category === cat) &&
      (query === '' || [c.name, c.category, c.blurb].join(' ').toLowerCase().includes(query)),
  );

  return (
    <div className="px-6 pb-32 pt-[58px]">
      <h1 className="text-[34px] font-bold tracking-tight">Discover</h1>
      <p className="mt-1 text-[16px] text-muted">Find events and clubs worth your time.</p>

      <label className="glass-pill mt-5 flex h-12 items-center gap-3 px-4">
        <SearchIcon width={20} height={20} className="text-white/70" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search events, clubs, places"
          className="w-full bg-transparent text-[16px] outline-none placeholder:text-white/45"
        />
        {q && (
          <button onClick={() => setQ('')} className="text-[13px] font-semibold text-accent">
            Clear
          </button>
        )}
      </label>

      <div className="no-scrollbar -mx-6 mt-4 flex gap-2 overflow-x-auto px-6">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={cn('chip', cat === c && 'chip-active')}>
            {c}
          </button>
        ))}
      </div>

      {!filtering && (
        <section className="mt-8">
          <SectionHeader title="Trending clubs" action="See all" href="/clubs" />
          <div className="no-scrollbar -mx-6 flex gap-3 overflow-x-auto px-6">
            {[...CLUBS].sort((a, b) => b.members - a.members).slice(0, 5).map((c) => (
              <Link key={c.id} href={`/clubs/${c.id}`} className="glass flex w-[150px] shrink-0 flex-col gap-3 rounded-[24px] p-4">
                <ClubMark club={c} size={44} />
                <div>
                  <div className="text-[15px] font-semibold leading-tight">{c.name}</div>
                  <div className="mt-0.5 text-[12px] text-muted">{c.members} members</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {filtering && clubs.length > 0 && (
        <section className="mt-7">
          <SectionHeader title="Clubs" />
          <div className="space-y-3">
            {clubs.map((c) => (
              <Link key={c.id} href={`/clubs/${c.id}`} className="glass flex items-center gap-4 rounded-[24px] px-5 py-4">
                <ClubMark club={c} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[16px] font-semibold">{c.name}</div>
                  <div className="truncate text-[13px] text-muted">{c.category} · {c.members} members</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <SectionHeader title={filtering ? 'Events' : 'Happening soon'} />
        {events.length === 0 ? (
          <div className="glass rounded-[24px] p-6 text-center text-[15px] text-muted">No events match that. Try another search.</div>
        ) : (
          <div className="space-y-3">
            {events.map((e) => (
              <EventRow key={e.id} e={e} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
