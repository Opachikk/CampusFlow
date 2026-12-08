'use client';

import { Link } from 'next-view-transitions';
import { useEffect, useState } from 'react';
import { HUES, getClub, sortEvents } from '@/lib/data';
import { dateFor, dow, fmtTime } from '@/lib/dates';
import { useApp } from '@/lib/store';
import { ArrowRight, DottedRing } from '@/components/Icons';
import LiquidGlass from '@/components/LiquidGlass';
import { AvatarStack, EventRow, SectionHeader, cn, friendsLine } from '@/components/ui';

const FILTERS = ['For you', 'Today', 'Clubs'] as const;

export default function ForYou() {
  const { joinedClubs, notifications, setSidebarOpen, events, user } = useApp();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('For you');
  const [greet, setGreet] = useState('Hello');

  useEffect(() => {
    const h = new Date().getHours();
    setGreet(h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
  }, []);

  const interests = user?.interests ?? [];
  const base = sortEvents(
    events.filter((e) => (filter === 'Today' ? e.offset === 0 : filter === 'Clubs' ? joinedClubs.includes(e.clubId) : true)),
  );
  const list =
    filter === 'For you'
      ? [...base].sort((a, b) => Number(interests.includes(b.category)) - Number(interests.includes(a.category)))
      : base;
  const featured = list[0];
  const rest = list.slice(1);
  const [ha, hb] = featured ? HUES[getClub(featured.clubId).hue] : HUES.blue;
  const d = featured ? dateFor(featured.offset) : null;

  return (
    <div className="px-6 pb-32 pt-[58px]">
      <header className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-tight">CampusFlow</h1>
        <LiquidGlass radius={17} bezel={8} refraction={9} className="glass relative h-[34px] w-[34px]">
          <button onClick={() => setSidebarOpen(true)} aria-label="Open menu" className="flex h-full w-full items-center justify-center">
            <DottedRing width={22} height={22} />
          </button>
          {notifications.length > 0 && <span className="pointer-events-none absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-ink" />}
        </LiquidGlass>
      </header>

      <h2 className="mt-8 text-[34px] font-bold leading-[1.1] tracking-tight">
        {greet},<br />{user?.name.split(' ')[0] ?? 'there'}
      </h2>
      <p className="mt-2 text-[16px] text-muted">Your campus, in sync.</p>

      <div className="mt-5 flex gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={cn('chip', filter === f && 'chip-active')}>
            {f === 'Clubs' ? 'Clubs' : f}
          </button>
        ))}
      </div>

      {!featured ? (
        <div className="glass mt-6 rounded-[28px] p-6 text-center text-[15px] text-muted">
          Nothing here yet. Join a club in the Club tab to see its events.
        </div>
      ) : (
        <>
          <div className="glass relative mt-6 rounded-[28px] p-4 pb-5">
            <Link href={`/events/${featured.id}`} className="block">
              <div className="relative overflow-hidden rounded-[22px] p-4" style={{ background: `linear-gradient(120deg, ${ha}, ${hb})`, minHeight: 116 }}>
                <div className="absolute -right-4 top-2 h-24 w-24 rounded-full bg-white/20 blur-xl" />
                <div className="absolute right-6 top-8 h-16 w-16 rounded-full bg-white/15 blur-lg" />
                <div className="relative text-[11px] font-semibold uppercase tracking-wider text-white/85">Featured</div>
                <div className="relative mt-1 max-w-[230px] text-[26px] font-bold leading-[1.1]">{featured.title}</div>
              </div>
              <div className="mt-3 px-1 text-[15px] text-white/85">
                {dow(d!)} · {fmtTime(featured.start)} <span className="mx-1">•</span> {featured.location}
              </div>
            </Link>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 px-1 pt-4 text-[14px]">
              <span className="text-white/90">{friendsLine(featured)}</span>
              {featured.friends.length > 0 && <AvatarStack names={featured.friends} />}
            </div>
            <LiquidGlass radius={22} bezel={10} refraction={12} className="glass absolute -bottom-5 right-3 h-[43px] w-[43px]">
              <Link href={`/events/${featured.id}`} aria-label="Open event" className="flex h-full w-full items-center justify-center">
                <ArrowRight width={22} height={22} />
              </Link>
            </LiquidGlass>
          </div>

          {rest.length > 0 && (
            <section className="mt-9">
              <SectionHeader title="This week" action="See all" href="/discover" />
              <div className="space-y-3">
                {rest.slice(0, 4).map((e) => (
                  <EventRow key={e.id} e={e} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
