'use client';

import { Link } from 'next-view-transitions';
import { useParams } from 'next/navigation';
import { useTransitionRouter as useRouter } from 'next-view-transitions';
import { getClub } from '@/lib/data';
import { dateFor, dow, fmtTime, relativeDay } from '@/lib/dates';
import { useApp } from '@/lib/store';
import { AvatarStack, BackButton, friendsLine } from '@/components/ui';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { rsvps, rsvp, cancelRsvp, findEvent } = useApp();
  const e = findEvent(id);

  if (!e)
    return (
      <div className="px-6 pt-[58px]">
        <BackButton />
        <p className="mt-10 text-muted">Event not found.</p>
      </div>
    );

  const club = getClub(e.clubId);
  const going = rsvps.includes(e.id);
  const d = dateFor(e.offset);

  return (
    <div className="px-6 pb-10 pt-[58px]">
      <BackButton />

      <div className="eyebrow mt-8">{e.tag}</div>
      <h1 className="mt-2 text-[34px] font-bold leading-[1.1] tracking-tight">{e.title}</h1>

      <div className="glass mt-6 grid grid-cols-2 gap-4 rounded-[26px] p-5">
        <div>
          <div className="text-[16px] font-semibold">{dow(d)} · {fmtTime(e.start)}</div>
          <div className="mt-1 text-[13px] text-muted">{relativeDay(e.offset)}</div>
        </div>
        <div>
          <div className="text-[16px] font-semibold">{e.location}</div>
          <div className="mt-1 text-[13px] text-muted">{e.area}</div>
        </div>
      </div>

      <p className="mt-6 text-[18px] leading-snug text-white/90">{e.about}</p>

      <div className="glass mt-6 flex items-center gap-4 rounded-[24px] px-5 py-4">
        <AvatarStack names={e.friends.length ? e.friends : ['S', 'T']} />
        <div>
          <div className="text-[16px] font-semibold">{friendsLine(e)}</div>
          <div className="text-[13px] text-muted">{e.friends.length ? `Join them — ${e.going} students attending` : 'Be one of the first from your circle'}</div>
        </div>
      </div>

      <Link href={`/clubs/${club.id}`} className="mt-6 block">
        <div className="text-[17px] font-semibold">Hosted by {club.name}</div>
        <div className="text-[14px] text-muted">Campus club · {club.rating} rating</div>
      </Link>

      {going ? (
        <div className="mt-10 space-y-3">
          <Link href={`/events/${e.id}/confirmed`} className="btn-glass text-accent">You’re going · view ticket</Link>
          <button onClick={() => cancelRsvp(e.id)} className="w-full text-center text-[14px] text-muted">Cancel RSVP</button>
        </div>
      ) : (
        <button
          onClick={() => {
            rsvp(e.id);
            router.push(`/events/${e.id}/confirmed`);
          }}
          className="btn-glass mt-10"
        >
          RSVP
        </button>
      )}
    </div>
  );
}
