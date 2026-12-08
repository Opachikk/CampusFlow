import { Link } from 'next-view-transitions';
import { BookIcon, HomeIcon, MapIcon, SearchIcon } from './Icons';
import LiquidGlass from './LiquidGlass';
import { cn } from './ui';

const TABS = [
  { href: '/', label: 'For You', Icon: HomeIcon },
  { href: '/discover', label: 'Discover', Icon: SearchIcon },
  { href: '/plans', label: 'Plans', Icon: MapIcon },
  { href: '/clubs', label: 'Club', Icon: BookIcon },
];

export default function TabBar({ path }: { path: string }) {
  const active = path.endsWith('/confirmed')
    ? '/plans'
    : TABS.find((t) => (t.href === '/' ? path === '/' : path.startsWith(t.href)))?.href;
  return (
    <LiquidGlass
      radius={32}
      bezel={20}
      refraction={28}
      className="glass absolute inset-x-4 bottom-4 z-20 flex h-16 items-center px-2"
      style={{ viewTransitionName: 'tabbar' }}
    >
      {TABS.map(({ href, label, Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn('relative flex flex-1 flex-col items-center gap-1 text-[11px] font-medium transition-colors', active === href ? 'text-accent' : 'text-white/85')}
        >
          <Icon width={22} height={22} />
          {label}
        </Link>
      ))}
    </LiquidGlass>
  );
}
