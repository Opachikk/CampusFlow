'use client';

import { useApp } from '@/lib/store';
import { getTheme } from '@/lib/themes';

type Hue = 'blue' | 'teal' | 'violet' | 'rose';
type Blob = { c: Hue; s: number; t: number; l?: number; r?: number };

const BLUE = 'blue', TEAL = 'teal', VIOLET = 'violet', ROSE = 'rose';

const SETS: Record<string, Blob[]> = {
  home: [{ c: BLUE, s: 190, t: 50, r: -40 }, { c: VIOLET, s: 220, t: 450, l: -90 }],
  discover: [{ c: TEAL, s: 200, t: 30, r: -50 }, { c: BLUE, s: 220, t: 470, l: -100 }],
  plans: [{ c: VIOLET, s: 190, t: 30, r: -40 }, { c: TEAL, s: 220, t: 500, l: -90 }],
  clubs: [{ c: VIOLET, s: 200, t: 40, r: -50 }, { c: BLUE, s: 220, t: 480, l: -100 }],
  event: [{ c: BLUE, s: 190, t: 50, r: -40 }, { c: VIOLET, s: 220, t: 470, l: -100 }],
  confirmed: [{ c: ROSE, s: 130, t: 50, l: -20 }, { c: TEAL, s: 200, t: 70, r: -40 }, { c: BLUE, s: 215, t: 470, l: -90 }],
  auth: [{ c: BLUE, s: 230, t: -30, r: -60 }, { c: TEAL, s: 220, t: 520, l: -100 }, { c: VIOLET, s: 150, t: 300, r: -70 }],
  studio: [{ c: TEAL, s: 220, t: 10, r: -60 }, { c: BLUE, s: 220, t: 460, l: -100 }],
};

function pick(path: string) {
  if (path === '/') return 'home';
  if (path === '/login' || path === '/signup') return 'auth';
  if (path.endsWith('/confirmed')) return 'confirmed';
  if (path.startsWith('/events')) return 'event';
  if (path.startsWith('/discover')) return 'discover';
  if (path.startsWith('/plans')) return 'plans';
  if (path.startsWith('/clubs')) return 'clubs';
  return 'studio';
}

export default function AmbientLayer({ path }: { path: string }) {
  const { theme } = useApp();
  const palette = getTheme(theme);
  const blobs = SETS[pick(path)];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]" style={{ viewTransitionName: 'ambient' }}>
      {blobs.map((b, i) => (
        <div
          key={`${path}-${i}`}
          className="ambient-blob absolute rounded-full"
          style={{
            ['--drift' as string]: ['drift-a', 'drift-b', 'drift-c'][i % 3],
            ['--dur' as string]: `${[17, 21, 25][i % 3]}s`,
            ['--delay' as string]: `${-i * 7}s`,
            width: b.s, height: b.s, top: b.t, left: b.l, right: b.r,
            background: palette[b.c], opacity: 0.55, filter: 'blur(55px)', transition: 'background-color .7s ease',
          }}
        />
      ))}
    </div>
  );
}
