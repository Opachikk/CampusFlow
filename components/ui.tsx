'use client';

import { Link } from 'next-view-transitions';
import { useTransitionRouter as useRouter } from 'next-view-transitions';
import { ChevronLeft, ChevronRight } from './Icons';
import { HUES, type CampusEvent, type Club } from '@/lib/data';
import { dateFor, dow, fmtTime } from '@/lib/dates';

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export function BackButton({ label = 'Back' }: { label?: string }) {
  const router = useRouter();
  return (
    <button onClick={() => router.back()} className="glass-pill flex h-[34px] items-center gap-1 pl-2.5 pr-4 text-[15px] font-medium">
      <ChevronLeft width={16} height={16} /> {label}
    </button>
  );
}

export function AvatarStack({ names }: { names: string[] }) {
  return (
    <div className="flex">
      {names.slice(0, 3).map((n, i) => (
        <span
          key={n}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/15 text-[12px] font-semibold backdrop-blur"
          style={{ marginLeft: i === 0 ? 0 : -8 }}
        >
          {n[0]}
        </span>
      ))}
    </div>
  );
}

export function friendsLine(e: CampusEvent) {
  if (e.friends.length === 0) return `${e.going} students going`;
  return `${e.friends.join(' and ')} ${e.friends.length > 1 ? 'are' : 'is'} going`;
}

export function EventRow({ e }: { e: CampusEvent }) {
  const d = dateFor(e.offset);
  return (
    <Link href={`/events/${e.id}`} className="glass flex items-center gap-4 rounded-[24px] px-5 py-4 transition active:scale-[0.99]">
      <div className="w-[54px] shrink-0 text-[13px] font-bold uppercase leading-tight text-accent">
        <div>{dow(d)}</div>
        <div>{fmtTime(e.start).replace(' AM', '').replace(' PM', '')}</div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[16px] font-semibold">{e.title}</div>
        <div className="truncate text-[13px] text-muted">
          {e.location} · {e.category}
        </div>
      </div>
      <ChevronRight width={18} height={18} className="shrink-0 text-white/80" />
    </Link>
  );
}

export function ClubMark({ club, size = 48 }: { club: Club; size?: number }) {
  const [a, b] = HUES[club.hue];
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-lg"
      style={{ width: size, height: size, fontSize: size * 0.36, background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      {club.name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')}
    </div>
  );
}

export function SectionHeader({ title, action, href }: { title: string; action?: string; href?: string }) {
  return (
    <div className="mb-3 flex items-baseline justify-between">
      <h2 className="h-section">{title}</h2>
      {action && href && (
        <Link href={href} className="text-[14px] font-semibold text-accent">
          {action}
        </Link>
      )}
    </div>
  );
}

export function Field({
  label, value, onChange, type = 'text', placeholder, autoComplete,
}: {
  label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block pl-2 text-[13px] font-medium text-muted">{label}</span>
      <span className="glass-pill block">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="field"
        />
      </span>
    </label>
  );
}
