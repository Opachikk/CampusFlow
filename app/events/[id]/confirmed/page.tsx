'use client';

import { useParams } from 'next/navigation';
import { dateFor, dow, fmtTime, toIcsStamp } from '@/lib/dates';
import { useApp } from '@/lib/store';
import { CheckIcon } from '@/components/Icons';

export default function Confirmed() {
  const { id } = useParams<{ id: string }>();
  const { reminderMins, findEvent } = useApp();
  const e = findEvent(id);
  if (!e) return null;
  const d = dateFor(e.offset);

  const addToCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CampusFlow//EN', 'BEGIN:VEVENT',
      `UID:${e.id}@campusflow`,
      `DTSTART:${toIcsStamp(d, e.start)}`,
      `DTEND:${toIcsStamp(d, e.end)}`,
      `SUMMARY:${e.title}`,
      `LOCATION:${e.location}, ${e.area}`,
      `DESCRIPTION:${e.about}`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${e.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="px-6 pb-32 pt-[58px]">
      <h1 className="mt-14 text-[34px] font-bold leading-tight tracking-tight">You’re on the list.</h1>
      <p className="mt-1 text-[16px] text-muted">We saved your spot at the {e.category.toLowerCase()}.</p>

      <div className="glass mx-auto mt-10 flex h-[133px] w-[133px] items-center justify-center rounded-full">
        <CheckIcon width={64} height={64} className="text-accent" />
      </div>

      <div className="glass mt-10 rounded-[28px] p-5">
        <div className="flex gap-5">
          <div className="w-[50px] shrink-0 text-[15px] font-bold uppercase leading-tight text-accent">
            <div>{dow(d)}</div>
            <div>{d.getDate()}</div>
          </div>
          <div>
            <div className="text-[22px] font-bold leading-tight">{e.title}</div>
            <div className="mt-3 text-[14px] text-muted">{fmtTime(e.start)} · {e.location}</div>
          </div>
        </div>
        <div className="mt-5 text-[14px] font-medium">
          {e.friends.length ? `Going with ${e.friends.join(' and ')}` : 'You’re going'}
        </div>
      </div>

      <button onClick={addToCalendar} className="btn-glass mt-6">Add to Calendar</button>
      <p className="mt-5 text-center text-[14px] text-muted">We’ll remind you {reminderMins} minutes before.</p>
    </div>
  );
}
