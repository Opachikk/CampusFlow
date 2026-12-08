'use client';

import { Link } from 'next-view-transitions';
import { useState } from 'react';
import { CLASSES, sortEvents } from '@/lib/data';
import { dateFor, dow, dowLong, fmtTime, monthShort } from '@/lib/dates';
import { useApp } from '@/lib/store';
import { cn } from '@/components/ui';

export default function Plans() {
  const { rsvps, events } = useApp();
  const [sel, setSel] = useState(0);
  const days = Array.from({ length: 7 }, (_, i) => dateFor(i));
  const d = days[sel];
  const cls = CLASSES[d.getDay()];
  const going = sortEvents(events.filter((e) => e.offset === sel && rsvps.includes(e.id)));
  const next = sortEvents(events.filter((e) => e.offset > sel && !rsvps.includes(e.id)))[0];
  const range = `${monthShort(days[0])} ${days[0].getDate()}–${days[6].getDate()}`;

  return (
    <div className="px-6 pb-32 pt-[58px]">
      <header className="mt-1 flex items-center justify-between">
        <h1 className="text-[34px] font-bold tracking-tight">My week</h1>
        <span className="glass-pill px-4 py-2 text-[14px] font-medium">{range}</span>
      </header>

      <div className="glass mt-6 flex justify-between rounded-[28px] px-3 py-3">
        {days.map((day, i) => (
          <button
            key={i}
            onClick={() => setSel(i)}
            className={cn(
              'flex h-12 w-[42px] flex-col items-center justify-center rounded-full text-[12px] font-medium transition',
              i === sel ? 'border border-white/30 bg-white/12 text-accent shadow-inner' : 'text-white/80',
            )}
          >
            <span className="text-[11px] opacity-80">{dow(day)[0]}</span>
            <span className="text-[15px] font-semibold">{day.getDate()}</span>
          </button>
        ))}
      </div>

      <h2 className="mt-8 text-[16px] font-medium text-muted">
        {dowLong(d)} · {d.getDate()} {monthShort(d)}
      </h2>

      <div className="mt-3 space-y-3">
        {cls && (
          <div className="glass relative overflow-hidden rounded-[24px] py-5 pl-7 pr-5">
            <span className="absolute inset-y-0 left-0 w-[5px] bg-accent" />
            <div className="text-[18px] font-semibold">{cls.title}</div>
            <div className="mt-1 text-[14px] text-muted">{cls.time} · {cls.room}</div>
          </div>
        )}
        {going.map((e) => (
          <Link key={e.id} href={`/events/${e.id}`} className="glass relative block overflow-hidden rounded-[24px] py-5 pl-7 pr-5">
            <span className="absolute inset-y-0 left-0 w-[5px] bg-[#4F6BF0]" />
            <div className="eyebrow text-[11px]">CampusFlow event</div>
            <div className="mt-1 text-[20px] font-bold leading-tight">{e.title}</div>
            <div className="mt-1 text-[14px] text-muted">{fmtTime(e.start)}–{fmtTime(e.end)} · {e.location}</div>
            <div className="mt-2 text-[13px] font-semibold text-accent">RSVP’d</div>
          </Link>
        ))}
        {!cls && going.length === 0 && (
          <div className="glass rounded-[24px] p-6 text-center text-[15px] text-muted">
            Nothing planned.{' '}
            <Link href="/discover" className="font-semibold text-accent">
              Find something to do
            </Link>
          </div>
        )}
      </div>

      {next && (
        <section className="mt-9">
          <h2 className="h-section mb-3">Next</h2>
          <Link href={`/events/${next.id}`} className="glass block rounded-[24px] px-5 py-4">
            <div className="text-[17px] font-semibold">{next.title}</div>
            <div className="mt-1 text-[14px] text-muted">
              {dow(dateFor(next.offset))} · {fmtTime(next.start)} · {next.location}
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
