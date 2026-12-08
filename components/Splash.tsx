'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/lib/store';

const MIN_MS = 2700; // let the animation finish even if the app is ready sooner

const PENNANTS = [
  { d: 'M-103 -79 L-83 -77 L-92 -50 Z', fill: '#22D3EE' },
  { d: 'M-72 -69 L-52 -68 L-62 -40 Z', fill: '#6366F1' },
  { d: 'M-41 -68 L-21 -67 L-31 -38 Z', fill: '#F97360' },
  { d: 'M-10 -75 L10 -74 L0 -46 Z', fill: '#14B8A6' },
  { d: 'M21 -87 L41 -85 L31 -57 Z', fill: '#22D3EE' },
  { d: 'M52 -95 L72 -94 L62 -65 Z', fill: '#6366F1' },
  { d: 'M82 -100 L102 -99 L92 -71 Z', fill: '#F97360' },
];

export default function Splash() {
  const { ready } = useApp();
  const [minDone, setMinDone] = useState(false);
  const [gone, setGone] = useState(false);
  const leaving = ready && minDone;

  useEffect(() => {
    const t = setTimeout(() => setMinDone(true), MIN_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setGone(true), 650);
    return () => clearTimeout(t);
  }, [leaving]);

  if (gone) return null;

  return (
    <div className={`splash absolute inset-0 z-[100] flex flex-col items-center justify-center bg-ink ${leaving ? 'splash-out' : ''}`} role="status" aria-label="Loading CampusFlow">
      <svg viewBox="-150 -140 300 280" className="w-[250px] overflow-visible" aria-hidden>
        {/* soft colour glows */}
        <g className="sp-glow" style={{ ['--d' as string]: '0s' }}>
          {[90, 72, 54, 36].map((r, i) => <circle key={r} cx="-50" cy="-40" r={r} fill="#5B5FE0" opacity={[0.07, 0.09, 0.12, 0.15][i]} />)}
        </g>
        <g className="sp-glow" style={{ ['--d' as string]: '0.12s' }}>
          {[80, 62, 44].map((r, i) => <circle key={r} cx="60" cy="50" r={r} fill="#14B8A6" opacity={[0.07, 0.1, 0.14][i]} />)}
        </g>
        <g className="sp-glow" style={{ ['--d' as string]: '0.24s' }}>
          {[40, 28].map((r, i) => <circle key={r} cx="-70" cy="70" r={r} fill="#F25C54" opacity={[0.08, 0.12][i]} />)}
        </g>

        <g className="sp-flyer">
          <g transform="rotate(-3)">
            {/* flyer */}
            <path className="sp-fade" style={{ ['--d' as string]: '0.25s' }} d="M-78 -96 L46 -100 L78 -70 L74 92 L-76 88 Z" fill="#FFFFFF" fillOpacity="0.09" />
            <path className="sp-draw" style={{ ['--d' as string]: '0.15s', ['--t' as string]: '0.9s' }} pathLength={1} d="M-78 -96 L46 -100 L78 -70 L74 92 L-76 88 Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" strokeLinejoin="round" />
            <path className="sp-draw" style={{ ['--d' as string]: '0.3s', ['--t' as string]: '0.8s' }} pathLength={1} d="M-76 88 L-78 -96 L46 -100" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path className="sp-fade" style={{ ['--d' as string]: '0.9s' }} d="M46 -100 L50 -68 L78 -70 Z" fill="#FFFFFF" fillOpacity="0.16" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" strokeLinejoin="round" />

            {/* cf monogram, drawn like a hand-written mark */}
            <g transform="translate(-5,14) scale(1.1)">
              <path className="sp-draw" style={{ ['--d' as string]: '1.0s', ['--t' as string]: '0.55s' }} pathLength={1} d="M-9 -11 A20 20 0 1 0 -9 19" fill="none" stroke="#F5F7FF" strokeWidth="10" strokeLinecap="round" />
              <path className="sp-draw" style={{ ['--d' as string]: '1.4s', ['--t' as string]: '0.55s' }} pathLength={1} d="M14 28 L14 -12 Q14 -32 32 -30" fill="none" stroke="#22D3EE" strokeWidth="10" strokeLinecap="round" />
              <path className="sp-draw" style={{ ['--d' as string]: '1.8s', ['--t' as string]: '0.5s' }} pathLength={1} d="M0 4 Q13 -8 26 4 T52 4" fill="none" stroke="#7C83FF" strokeWidth="8" strokeLinecap="round" />
            </g>

            <path className="sp-draw" style={{ ['--d' as string]: '2.1s', ['--t' as string]: '0.35s' }} pathLength={1} d="M-50 68 L38 66" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
            <path className="sp-draw" style={{ ['--d' as string]: '2.25s', ['--t' as string]: '0.25s' }} pathLength={1} d="M-50 79 L-6 80" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />

            {/* bunting */}
            <path className="sp-draw" style={{ ['--d' as string]: '0.6s', ['--t' as string]: '0.8s' }} pathLength={1} d="M-122 -100 Q-62 -52 0 -76 T122 -102" fill="none" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
            {PENNANTS.map((p, i) => (
              <path key={i} className="sp-pennant" style={{ ['--d' as string]: `${1.0 + i * 0.09}s` }} d={p.d} fill={p.fill} fillOpacity="0.9" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" strokeLinejoin="round" />
            ))}
            <circle className="sp-pin" style={{ ['--d' as string]: '1.7s' }} cx="-61" cy="-70" r="6.5" fill="#22D3EE" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
            <circle className="sp-pin" style={{ ['--d' as string]: '1.8s' }} cx="31" cy="-87" r="6.5" fill="#22D3EE" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
          </g>
        </g>
      </svg>

      <div className="sp-word mt-2 text-[30px] font-bold tracking-tight text-white">CampusFlow</div>
      <div className="sp-tag mt-1.5 text-[14px] text-muted">Your campus, in sync.</div>

      <div className="mt-9 h-[3px] w-[132px] overflow-hidden rounded-full bg-white/10">
        <div className="sp-bar h-full w-full origin-left rounded-full" style={{ background: 'linear-gradient(90deg,#22D3EE,#7C83FF)' }} />
      </div>
    </div>
  );
}
