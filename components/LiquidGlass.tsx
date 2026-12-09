'use client';

import { useEffect, useId, useRef, useState } from 'react';

/**
 * Liquid glass: content scrolling underneath is refracted at the rim (like a convex lens),
 * with slight colour dispersion, saturation and a soft specular edge.
 * Uses an SVG displacement map via `backdrop-filter: url(#…)`, which Chromium browsers
 * (Chrome, Edge, Brave, Android Chrome) support. iPhone (WebKit) and Firefox use frosted glass instead.
 */

type Props = React.HTMLAttributes<HTMLDivElement> & {
  radius?: number;      // corner radius in px (pass a big number for a circle/pill)
  bezel?: number;       // width of the refracting rim in px
  refraction?: number;  // max displacement in px at the very edge
  tint?: string;        // body tint colour
  saturation?: number;  // colour boost of what's behind the glass (1 = none). Stacked glass layers should use 1
};

// Refraction needs `backdrop-filter: url(#svg)`, which every Chromium browser supports (desktop Chrome/Edge,
// Android Chrome, Samsung Internet). iOS browsers (WebKit) and Firefox can't, so they get frosted glass.
// Very low-memory Android phones also use the fallback so scrolling stays smooth.
export const canRefract = () => {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  if (!/Chrome\//.test(ua) || /Firefox|OPR\/|CriOS|FxiOS/.test(ua)) return false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return !(typeof mem === 'number' && mem < 3);
};

export function buildMap(w: number, h: number, radius: number, bezel: number) {
  const s = 2; // render the map at 2x for smooth edges
  const W = Math.round(w * s), H = Math.round(h * s);
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(W, H);
  const hx = W / 2, hy = H / 2;
  const R = Math.min(radius * s, hx, hy);
  const B = bezel * s;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const cx = x + 0.5 - hx, cy = y + 0.5 - hy;
      const px = Math.abs(cx) - (hx - R), py = Math.abs(cy) - (hy - R);
      const ax = Math.max(px, 0), ay = Math.max(py, 0);
      const outside = Math.hypot(ax, ay);
      const depth = -(outside + Math.min(Math.max(px, py), 0) - R); // distance inside the edge
      let dx = 0, dy = 0;
      if (depth >= 0 && depth < B) {
        const t = depth / B;
        const m = Math.pow(1 - t, 2.2); // strongest at the very edge, fading to the flat centre
        let gx: number, gy: number;
        if (px > 0 && py > 0) { gx = ax / outside; gy = ay / outside; }
        else if (px > py) { gx = 1; gy = 0; }
        else { gx = 0; gy = 1; }
        dx = -gx * Math.sign(cx) * m; // sample from further inside → edge content bends inward
        dy = -gy * Math.sign(cy) * m;
      }
      const i = (y * W + x) * 4;
      img.data[i] = 128 + dx * 127;
      img.data[i + 1] = 128 + dy * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

export const CH = {
  r: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
  g: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
  b: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
};

export default function LiquidGlass({
  children, className, style, radius = 32, bezel = 18, refraction = 26,
  tint = 'rgba(10,15,32,0.26)', saturation = 1.5, ...rest
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [ok, setOk] = useState(false);
  const [fx, setFx] = useState<{ w: number; h: number; map: string } | null>(null);

  useEffect(() => setOk(canRefract()), []);

  useEffect(() => {
    if (!ok || !ref.current) return;
    const el = ref.current;
    const update = () => {
      const w = el.offsetWidth, h = el.offsetHeight;
      if (w < 2 || h < 2) return;
      setFx((p) => (p && p.w === w && p.h === h ? p : { w, h, map: buildMap(w, h, radius, bezel) }));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ok, radius, bezel]);

  const id = `lg-${uid}`;
  const filter = fx ? `url(#${id})` : `blur(14px) saturate(${saturation})`;
  const sR = refraction * 2, sG = sR * 0.94, sB = sR * 0.88; // different bend per colour = dispersion

  return (
    <>
      {fx && (
        <svg aria-hidden width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
          <defs>
            <filter id={id} x="0" y="0" width={fx.w} height={fx.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feImage href={fx.map} x="0" y="0" width={fx.w} height={fx.h} preserveAspectRatio="none" result="map" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={sR} xChannelSelector="R" yChannelSelector="G" result="dR" />
              <feColorMatrix in="dR" type="matrix" values={CH.r} result="R" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={sG} xChannelSelector="R" yChannelSelector="G" result="dG" />
              <feColorMatrix in="dG" type="matrix" values={CH.g} result="G" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={sB} xChannelSelector="R" yChannelSelector="G" result="dB" />
              <feColorMatrix in="dB" type="matrix" values={CH.b} result="B" />
              <feBlend in="R" in2="G" mode="screen" result="RG" />
              <feBlend in="RG" in2="B" mode="screen" result="RGB" />
              <feGaussianBlur in="RGB" stdDeviation="0.5" result="soft" />
              <feColorMatrix in="soft" type="saturate" values={String(saturation)} />
            </filter>
          </defs>
        </svg>
      )}
      <div
        ref={ref}
        className={className}
        style={{
          background: `linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.01)), ${tint}`,
          backdropFilter: filter,
          WebkitBackdropFilter: filter,
          borderRadius: radius,
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(255,255,255,0.1), inset 0 0 16px rgba(255,255,255,0.06), 0 10px 30px rgba(0,0,0,0.35)',
          ...style,
        }}
        {...rest}
      >
        {children}
      </div>
    </>
  );
}
