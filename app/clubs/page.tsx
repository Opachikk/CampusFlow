'use client';

import { Link } from 'next-view-transitions';
import { CLUBS, sortEvents } from '@/lib/data';
import { dateFor, dow, fmtTime } from '@/lib/dates';
import { useApp } from '@/lib/store';
import { ArrowRight } from '@/components/Icons';
import { ClubMark, SectionHeader } from '@/components/ui';

export default function Clubs() {
  const { joinedClubs, toggleClub, events } = useApp();
  const mine = CLUBS.filter((c) => joinedClubs.includes(c.id));
  const others = CLUBS.filter((c) => !joinedClubs.includes(c.id));

  return (
    <div className="px-6 pb-32 pt-[58px]">
      <h1 className="text-[34px] font-bold tracking-tight">Clubs</h1>
      <p className="mt-1 text-[16px] text-muted">Find your people.</p>

      <section className="mt-7">
        <SectionHeader title="Your clubs" />
        {mine.length === 0 ? (
          <div className="glass rounded-[24px] p-6 text-center text-[15px] text-muted">You haven’t joined any clubs yet. Pick one below.</div>
        ) : (
          <div className="space-y-3">
            {mine.map((c) => {
              const next = sortEvents(events.filter((e) => e.clubId === c.id))[0];
              return (
                <Link key={c.id} href={`/clubs/${c.id}`} className="glass flex items-center gap-4 rounded-[26px] p-4">
                  <ClubMark club={c} size={52} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[17px] font-semibold">{c.name}</div>
                    <div className="truncate text-[13px] text-muted">
                      {next ? `Next: ${dow(dateFor(next.offset))} · ${fmtTime(next.start)}` : 'No upcoming events'}
                    </div>
                  </div>
                  <ArrowRight width={20} height={20} className="text-white/70" />
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-9">
        <SectionHeader title="Explore clubs" />
        <div className="space-y-3">
          {others.map((c) => (
            <div key={c.id} className="glass flex items-center gap-4 rounded-[26px] p-4">
              <Link href={`/clubs/${c.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                <ClubMark club={c} size={48} />
                <div className="min-w-0">
                  <div className="truncate text-[16px] font-semibold">{c.name}</div>
                  <div className="truncate text-[13px] text-muted">{c.blurb}</div>
                </div>
              </Link>
              <button onClick={() => toggleClub(c.id)} className="chip chip-active shrink-0">
                Join
              </button>
            </div>
          ))}
        </div>
      </section>

      <Link href="/studio" className="glass mt-8 flex items-center justify-between rounded-[24px] px-5 py-4">
        <div>
          <div className="text-[16px] font-semibold">Run a club?</div>
          <div className="text-[13px] text-muted">Create events in Club Studio</div>
        </div>
        <ArrowRight width={20} height={20} className="text-accent" />
      </Link>
    </div>
  );
}
