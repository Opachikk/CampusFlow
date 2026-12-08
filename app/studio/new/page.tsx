'use client';

import { useState } from 'react';
import { useTransitionRouter as useRouter } from 'next-view-transitions';
import { CLUBS, INTERESTS } from '@/lib/data';
import { dateFor, dow, fmtTime } from '@/lib/dates';
import { useApp } from '@/lib/store';
import { BackButton, Field, cn } from '@/components/ui';

const TIMES = Array.from({ length: 36 }, (_, i) => {
  const m = 6 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
});

export default function NewEvent() {
  const router = useRouter();
  const { addEvent, joinedClubs } = useApp();
  const myClubs = CLUBS.filter((c) => joinedClubs.includes(c.id));
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(INTERESTS[0]);
  const [offset, setOffset] = useState(1);
  const [start, setStart] = useState('17:00');
  const [end, setEnd] = useState('18:30');
  const [location, setLocation] = useState('');
  const [about, setAbout] = useState('');
  const [clubId, setClubId] = useState(myClubs[0]?.id ?? '');
  const [error, setError] = useState('');

  const publish = () => {
    if (!clubId) return setError('Join a club first — events are hosted by a club.');
    if (title.trim().length < 3) return setError('Give your event a title.');
    if (!location.trim()) return setError('Where is it happening?');
    if (end <= start) return setError('End time must be after the start time.');
    const id = addEvent({
      title: title.trim(), tag: `${category} event`, category, clubId, offset, start, end,
      location: location.trim(), area: 'On campus', about: about.trim() || 'More details coming soon.',
    });
    router.push(`/events/${id}`);
  };

  const select = 'w-full appearance-none bg-transparent px-5 text-[16px] outline-none [&>option]:bg-[#0f1529]';

  return (
    <div className="px-6 pb-12 pt-[58px]">
      <BackButton />
      <h1 className="mt-6 text-[34px] font-bold tracking-tight">New event</h1>
      <p className="mt-1 text-[16px] text-muted">Publish it to everyone on campus.</p>

      <div className="mt-7 space-y-5">
        <Field label="Title" value={title} onChange={setTitle} placeholder="Intro to Figma" />

        <div>
          <div className="mb-2 pl-2 text-[13px] font-medium text-muted">Category</div>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={cn('chip', category === c && 'chip-active')}>{c}</button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 pl-2 text-[13px] font-medium text-muted">Day</div>
          <div className="glass flex justify-between rounded-[24px] px-2 py-2">
            {Array.from({ length: 7 }, (_, i) => dateFor(i)).map((d, i) => (
              <button key={i} onClick={() => setOffset(i)} className={cn('flex h-12 w-[40px] flex-col items-center justify-center rounded-full text-[11px] transition', i === offset ? 'border border-white/30 bg-white/12 text-accent' : 'text-white/80')}>
                <span className="opacity-80">{dow(d)[0]}</span>
                <span className="text-[15px] font-semibold">{d.getDate()}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1.5 block pl-2 text-[13px] font-medium text-muted">Starts</span>
            <span className="glass-pill block h-12 leading-[48px]">
              <select value={start} onChange={(e) => setStart(e.target.value)} className={cn(select, 'h-12')}>
                {TIMES.map((t) => <option key={t} value={t}>{fmtTime(t)}</option>)}
              </select>
            </span>
          </label>
          <label className="block">
            <span className="mb-1.5 block pl-2 text-[13px] font-medium text-muted">Ends</span>
            <span className="glass-pill block h-12 leading-[48px]">
              <select value={end} onChange={(e) => setEnd(e.target.value)} className={cn(select, 'h-12')}>
                {TIMES.map((t) => <option key={t} value={t}>{fmtTime(t)}</option>)}
              </select>
            </span>
          </label>
        </div>

        <Field label="Location" value={location} onChange={setLocation} placeholder="Innovation Lab" />

        <label className="block">
          <span className="mb-1.5 block pl-2 text-[13px] font-medium text-muted">About</span>
          <span className="glass block rounded-[24px]">
            <textarea value={about} onChange={(e) => setAbout(e.target.value)} rows={3} placeholder="What should people expect?" className="w-full resize-none bg-transparent px-5 py-3.5 text-[16px] outline-none placeholder:text-white/40" />
          </span>
        </label>

        <div>
          <div className="mb-2 pl-2 text-[13px] font-medium text-muted">Hosted by</div>
          {myClubs.length === 0 ? (
            <p className="pl-2 text-[14px] text-muted">Join a club from the Club tab to host events.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {myClubs.map((c) => (
                <button key={c.id} onClick={() => setClubId(c.id)} className={cn('chip', clubId === c.id && 'chip-active')}>{c.name}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {error && <p className="mt-4 pl-2 text-[13px] text-red-300">{error}</p>}
      <button onClick={publish} className="btn-glass btn-primary mt-7">Publish event</button>
    </div>
  );
}
