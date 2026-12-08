'use client';

import { Link } from 'next-view-transitions';
import { useParams } from 'next/navigation';
import { CLUBS, HUES, sortEvents } from '@/lib/data';
import { useApp } from '@/lib/store';
import { BackButton, ClubMark, EventRow, SectionHeader } from '@/components/ui';

export default function ClubDetail() {
  const { id } = useParams<{ id: string }>();
  const { joinedClubs, toggleClub, events: all } = useApp();
  const club = CLUBS.find((c) => c.id === id);

  if (!club)
    return (
      <div className="px-6 pt-[58px]">
        <BackButton />
        <p className="mt-10 text-muted">Club not found.</p>
      </div>
    );

  const joined = joinedClubs.includes(club.id);
  const [a, b] = HUES[club.hue];
  const events = sortEvents(all.filter((e) => e.clubId === club.id));

  return (
    <div className="px-6 pb-12 pt-[58px]">
      <BackButton />
      <div className="mt-6 flex items-center gap-4">
        <ClubMark club={club} size={72} />
        <div>
          <div className="eyebrow">{club.category} club</div>
          <h1 className="text-[28px] font-bold leading-tight tracking-tight">{club.name}</h1>
        </div>
      </div>

      <div className="glass mt-6 flex justify-around rounded-[24px] py-4 text-center" style={{ boxShadow: `inset 0 1px 0 rgba(255,255,255,.14), 0 0 40px ${a}33` }}>
        <div><div className="text-[20px] font-bold">{club.members}</div><div className="text-[12px] text-muted">Members</div></div>
        <div><div className="text-[20px] font-bold">{club.rating}</div><div className="text-[12px] text-muted">Rating</div></div>
        <div><div className="text-[20px] font-bold">{events.length}</div><div className="text-[12px] text-muted">Upcoming</div></div>
      </div>

      <p className="mt-6 text-[16px] leading-relaxed text-white/90">{club.about}</p>

      <button
        onClick={() => toggleClub(club.id)}
        className="btn-glass mt-6"
        style={joined ? undefined : { background: `linear-gradient(120deg, ${a}, ${b})`, borderColor: 'rgba(255,255,255,0.3)' }}
      >
        {joined ? 'Joined · tap to leave' : 'Join club'}
      </button>

      <section className="mt-9">
        <SectionHeader title="Upcoming events" />
        {events.length === 0 ? (
          <div className="glass rounded-[24px] p-6 text-center text-[15px] text-muted">No events scheduled yet.</div>
        ) : (
          <div className="space-y-3">{events.map((e) => <EventRow key={e.id} e={e} />)}</div>
        )}
      </section>
    </div>
  );
}
