'use client';

import { useApp } from '@/lib/store';
import { THEMES } from '@/lib/themes';
import { BackButton, cn } from '@/components/ui';
import { CheckIcon } from '@/components/Icons';

export default function Settings() {
  const { reminderMins, setReminderMins, reset, user, logout, theme, setTheme } = useApp();
  return (
    <div className="px-6 pb-12 pt-[58px]">
      <BackButton />
      <h1 className="mt-6 text-[34px] font-bold tracking-tight">Settings</h1>

      <section className="glass mt-6 rounded-[26px] p-5">
        <div className="text-[16px] font-semibold">Theme</div>
        <div className="mt-1 text-[13px] text-muted">Pick a background for the whole app.</div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {THEMES.map((t) => {
            const on = theme === t.id;
            return (
              <button key={t.id} onClick={() => setTheme(t.id)} className="text-center" aria-pressed={on}>
                <span
                  className={cn('relative block h-[72px] overflow-hidden rounded-[18px] border transition', on ? 'border-accent ring-2 ring-accent/40' : 'border-white/15')}
                  style={{
                    background: `radial-gradient(circle at 15% 85%, ${t.blue} 0%, transparent 60%), radial-gradient(circle at 88% 12%, ${t.violet} 0%, transparent 55%), radial-gradient(circle at 80% 90%, ${t.teal}99 0%, transparent 50%), ${t.bg}`,
                  }}
                >
                  {on && (
                    <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-black">
                      <CheckIcon width={12} height={12} />
                    </span>
                  )}
                </span>
                <span className={cn('mt-1.5 block text-[12px] font-medium', on ? 'text-accent' : 'text-white/80')}>{t.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="glass mt-4 rounded-[26px] p-5">
        <div className="text-[16px] font-semibold">Event reminders</div>
        <div className="mt-1 text-[13px] text-muted">How early should we nudge you?</div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {[15, 30, 45, 60].map((m) => (
            <button key={m} onClick={() => setReminderMins(m)} className={cn('chip px-0 text-center', reminderMins === m && 'chip-active')}>
              {m}m
            </button>
          ))}
        </div>
      </section>

      <section className="glass mt-4 rounded-[26px] p-5">
        <div className="text-[16px] font-semibold">Account</div>
        <div className="mt-1 break-all text-[13px] text-muted">{user?.email}</div>
      </section>

      <section className="glass mt-4 rounded-[26px] p-5">
        <div className="text-[16px] font-semibold">Privacy</div>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">
          CampusFlow only shows friends who’ve RSVP’d to the same event. You control who can see your plans once accounts go live.
        </p>
      </section>

      <button onClick={reset} className="btn-glass mt-6 text-white/80">Reset demo data</button>
      <button onClick={logout} className="btn-glass mt-3 text-red-300">Log out</button>
    </div>
  );
}
