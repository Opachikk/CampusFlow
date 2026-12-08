'use client';

import Link from 'next/link';
import { AVATARS } from '@/lib/data';
import { useApp } from '@/lib/store';
import { getTheme } from '@/lib/themes';
import { BellIcon, BroadcastIcon, ChevronRight, GearIcon, LogoutIcon, PencilIcon } from './Icons';
import { cn } from './ui';

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, notifications, clearNotifications, avatar, cycleAvatar, logout, user, theme } = useApp();
  const palette = getTheme(theme);
  const close = () => setSidebarOpen(false);

  return (
    <div className={cn('absolute inset-0 z-40', sidebarOpen ? '' : 'pointer-events-none')}>
      <div onClick={close} className={cn('absolute inset-0 bg-[#050813]/45 transition-opacity duration-300', sidebarOpen ? 'opacity-100' : 'opacity-0')} />

      <aside
        className={cn('sb-panel transition-transform duration-[380ms] ease-[cubic-bezier(.22,.8,.2,1)]', sidebarOpen ? 'translate-x-0' : 'translate-x-[110%]')}
        style={{ visibility: sidebarOpen ? 'visible' : 'hidden', transitionProperty: 'transform, visibility', transitionDelay: sidebarOpen ? '0s' : '0s, .38s', ['--sb-a' as string]: palette.blue, ['--sb-b' as string]: palette.violet, ['--sb-c' as string]: palette.teal, ['--sb-bg' as string]: palette.bg }}
      >
        <button onClick={close} aria-label="Close" className="sb-round absolute left-3 top-[18px] h-[34px] w-[34px]">
          <ChevronRight width={17} height={17} strokeWidth={1.4} />
        </button>

        <div className="relative mx-auto mt-1">
          <div className="flex h-[132px] w-[132px] items-center justify-center rounded-full bg-black text-[74px] leading-none">
            {AVATARS[avatar % AVATARS.length]}
          </div>
          <button onClick={cycleAvatar} aria-label="Change avatar" className="sb-round absolute -right-0.5 top-0.5 h-[20px] w-[20px]">
            <PencilIcon width={10} height={10} />
          </button>
        </div>

        <Link href="/profile" onClick={close} className="relative mx-auto mt-3.5 block text-center">
          <div className="text-[28px] font-semibold leading-tight tracking-tight">{user?.name}</div>
          <div className="mt-0.5 text-[21px] font-semibold leading-tight">{user?.college}</div>
          <div className="mt-1 text-[14px] font-medium text-white/85">{user?.city}</div>
          <span className="sb-round absolute -right-4 top-1 h-[20px] w-[20px]">
            <PencilIcon width={10} height={10} />
          </span>
        </Link>

        <section className="sb-card mt-4 min-h-0 flex-1 overflow-y-auto no-scrollbar">
          <div className="relative mb-3.5 flex items-center justify-center gap-1.5 text-[16px] font-semibold">
            <BellIcon width={15} height={15} /> Notifications
            {notifications.length > 0 && (
              <button onClick={clearNotifications} className="sb-round absolute -right-1 -top-1 h-[22px] px-2.5 text-[10px] font-semibold">
                Clear
              </button>
            )}
          </div>
          {notifications.length === 0 ? (
            <p className="py-10 text-center text-[13px] text-white/75">You’re all caught up.</p>
          ) : (
            <ul className="space-y-2">
              {notifications.map((n, i) => (
                <li key={n} data-lvl={Math.min(i, 2)} className="sb-item">{n}</li>
              ))}
            </ul>
          )}
        </section>

        <div className="mt-4 space-y-2.5">
          <Link href="/studio" onClick={close} className="sb-btn">
            <BroadcastIcon width={22} height={22} className="shrink-0" /> <span className="flex-1 pr-[22px] text-center">Club Studio</span>
          </Link>
          <Link href="/settings" onClick={close} className="sb-btn">
            <GearIcon width={22} height={22} className="shrink-0" /> <span className="flex-1 pr-[22px] text-center">Settings & Privacy</span>
          </Link>
          <button onClick={logout} className="sb-btn sb-btn-danger">
            <LogoutIcon width={22} height={22} className="shrink-0 text-[#E5484D]" /> <span className="flex-1 pr-[22px] text-center">Log Out</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
