'use client';

import { useState } from 'react';
import { AVATARS, INTERESTS, sortEvents } from '@/lib/data';
import { useApp } from '@/lib/store';
import { PencilIcon } from '@/components/Icons';
import { BackButton, EventRow, Field, SectionHeader, cn } from '@/components/ui';

export default function Profile() {
  const { user, updateUser, avatar, cycleAvatar, joinedClubs, rsvps, customEvents, events } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [college, setCollege] = useState(user?.college ?? '');
  const [city, setCity] = useState(user?.city ?? '');
  if (!user) return null;

  const going = sortEvents(events.filter((e) => rsvps.includes(e.id)));
  const toggle = (i: string) =>
    updateUser({ interests: user.interests.includes(i) ? user.interests.filter((x) => x !== i) : [...user.interests, i] });
  const save = () => {
    updateUser({ name: name.trim() || user.name, college: college.trim() || user.college, city: city.trim() || user.city });
    setEditing(false);
  };

  return (
    <div className="px-6 pb-12 pt-[58px]">
      <BackButton />

      <div className="mt-6 flex flex-col items-center text-center">
        <div className="relative">
          <div className="flex h-[108px] w-[108px] items-center justify-center rounded-full bg-black text-[60px] leading-none">{AVATARS[avatar % AVATARS.length]}</div>
          <button onClick={cycleAvatar} aria-label="Change avatar" className="absolute -right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-black">
            <PencilIcon width={12} height={12} />
          </button>
        </div>
        <h1 className="mt-4 text-[28px] font-bold tracking-tight">{user.name}</h1>
        <div className="text-[16px] font-semibold">{user.college}</div>
        <div className="text-[14px] text-muted">{user.city}</div>
      </div>

      <div className="glass mt-6 flex justify-around rounded-[24px] py-4 text-center">
        <div><div className="text-[20px] font-bold">{joinedClubs.length}</div><div className="text-[12px] text-muted">Clubs</div></div>
        <div><div className="text-[20px] font-bold">{rsvps.length}</div><div className="text-[12px] text-muted">RSVPs</div></div>
        <div><div className="text-[20px] font-bold">{customEvents.length}</div><div className="text-[12px] text-muted">Hosted</div></div>
      </div>

      <section className="mt-8">
        <SectionHeader title="Interests" />
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <button key={i} onClick={() => toggle(i)} className={cn('chip', user.interests.includes(i) && 'chip-active')}>{i}</button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="h-section">Details</h2>
          <button onClick={() => (editing ? save() : setEditing(true))} className="text-[14px] font-semibold text-accent">{editing ? 'Save' : 'Edit'}</button>
        </div>
        {editing ? (
          <div className="space-y-4">
            <Field label="Full name" value={name} onChange={setName} />
            <Field label="College" value={college} onChange={setCollege} />
            <Field label="City" value={city} onChange={setCity} />
          </div>
        ) : (
          <div className="glass rounded-[24px] px-5 py-4 text-[14px]">
            <div className="text-muted">Email</div>
            <div className="mt-0.5 break-all font-medium">{user.email}</div>
          </div>
        )}
      </section>

      <section className="mt-8">
        <SectionHeader title="My RSVPs" />
        {going.length === 0 ? (
          <div className="glass rounded-[24px] p-6 text-center text-[15px] text-muted">No RSVPs yet. Find something in Discover.</div>
        ) : (
          <div className="space-y-3">{going.map((e) => <EventRow key={e.id} e={e} />)}</div>
        )}
      </section>
    </div>
  );
}
