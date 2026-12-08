'use client';

import { useEffect, useState } from 'react';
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

type Scene = { key: string; leaving: boolean };

/**
 * The glows are plain radial gradients (no blur filter) that only move with transform, so the
 * browser can animate them on the GPU. When the screen changes, the old scene fades out while
 * the new one fades in; nothing is re-created or snapshotted.
 */
export default function AmbientLayer({ path }: { path: string }) {
  const { theme } = useApp();
  const palette = getTheme(theme);
  const key = pick(path);
  const [scenes, setScenes] = useState<Scene[]>([{ key, leaving: false }]);

  useEffect(() => {
    setScenes((cur) => {
      if (cur.some((s) => s.key === key && !s.leaving)) return cur;
      return [...cur.map((s) => ({ ...s, leaving: true })), { key, leaving: false }];
    });
    const t = setTimeout(() => setScenes((cur) => cur.filter((s) => !s.leaving)), 1000);
    return () => clearTimeout(t);
  }, [key]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
      {scenes.map((sc) => (
        <div key={sc.key} className="ambient-scene absolute inset-0" style={{ opacity: sc.leaving ? 0 : 1 }}>
          {SETS[sc.key].map((b, i) => {
            const grow = b.s * 0.4; // the gradient fades out softly, so the box is larger than the visible glow
            return (
              <div
                key={i}
                className="ambient-blob absolute rounded-full"
                style={{
                  ['--drift' as string]: ['drift-a', 'drift-b', 'drift-c'][i % 3],
                  ['--dur' as string]: `${[17, 21, 25][i % 3]}s`,
                  ['--delay' as string]: `${-i * 7}s`,
                  width: b.s * 1.8, height: b.s * 1.8,
                  top: b.t - grow,
                  left: b.l !== undefined ? b.l - grow : undefined,
                  right: b.r !== undefined ? b.r - grow : undefined,
                  background: `radial-gradient(closest-side, color-mix(in srgb, ${palette[b.c]} 62%, transparent) 0%, color-mix(in srgb, ${palette[b.c]} 42%, transparent) 38%, color-mix(in srgb, ${palette[b.c]} 16%, transparent) 70%, transparent 100%)`,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
