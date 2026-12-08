'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/lib/store';
import { getTheme } from '@/lib/themes';
import TabBar from './TabBar';
import Sidebar from './Sidebar';
import AmbientLayer from './AmbientLayer';
import Splash from './Splash';

const AUTH = ['/login', '/signup'];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { ready, user, theme } = useApp();
  const isAuth = AUTH.includes(path);
  const showTabs = path === '/' || path === '/discover' || path === '/plans' || path === '/clubs' || path.endsWith('/confirmed');
  const redirecting = ready && ((!user && !isAuth) || (user && isAuth));

  useEffect(() => {
    if (!ready) return;
    if (!user && !isAuth) router.replace('/login');
    else if (user && isAuth) router.replace('/');
  }, [ready, user, isAuth, router]);

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#04060d] sm:p-6">
      <div style={{ ["--bg" as string]: getTheme(theme).bg }} className="relative h-[100dvh] w-full overflow-hidden bg-ink transition-colors duration-700 sm:h-[852px] sm:max-w-[393px] sm:rounded-[48px] sm:border sm:border-white/10 sm:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <AmbientLayer path={path} />
        <main
          key={path}
          className="page-in no-scrollbar relative z-10 h-full overflow-y-auto"
          style={{ viewTransitionName: 'page' }}
        >
          {ready && !redirecting ? children : null}
        </main>
        {showTabs && <TabBar path={path} />}
        {user && <Sidebar />}
        <Splash />
      </div>
    </div>
  );
}
