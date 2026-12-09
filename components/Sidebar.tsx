'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AVATARS } from '@/lib/data';
import { useApp } from '@/lib/store';
import { BellIcon, BroadcastIcon, ChevronRight, GearIcon, LogoutIcon, PencilIcon } from './Icons';
import LiquidGlass from './LiquidGlass';

/**
 * Sidebar, built 1:1 from the Figma frame "02 — Student / Sidebar".
 *
 * In the design every piece is a *transparent* shape with Figma's Glass effect on it (no gradient fills),
 * so the panel, notification card, pills and buttons are all LiquidGlass layers with tiny tints.
 * Numbers are Figma coordinates, measured from the panel's left edge (frame x = 101).
 *
 * Layout (position / size / type) is written as inline styles on purpose: it can never depend on Tailwind
 * having regenerated its CSS, so the sidebar can't collapse after a hot reload.
 *
 * A backdrop-filter element only "sees" what is behind it up to its nearest backdrop-filter ancestor,
 * so glass layers are SIBLINGS of their content (never parents) — otherwise pills/buttons would not
 * pick up the blurred app behind the panel.
 */

const rim = (t: number, l: number, b: number, r: number) =>
  `inset 0 1px 0 rgba(255,255,255,${t}), inset 1px 0 0 rgba(255,255,255,${l}), inset 0 -1px 0 rgba(255,255,255,${b}), inset -1px 0 0 rgba(255,255,255,${r})`;
const DROP = '0 4px 12px rgba(0,0,0,0.25)';
const FILL = 'rgba(255,255,255,0.015)';

// Refraction (SVG displacement) is the expensive part while the panel slides, so:
//  - small pieces always use the lighter glass look (blur + rim, no SVG filter)
//  - the big card slides with that lighter glass, then the refracting layer fades in once the panel has settled
const REFRACT_SMALL = false;

function Glass({ refract, radius, bezel, refraction, style }: { refract: boolean; radius: number; bezel: number; refraction: number; style: CSSProperties }) {
  if (refract) return <LiquidGlass saturation={1} radius={radius} bezel={bezel} refraction={refraction} style={style} />;
  return <div aria-hidden style={{ borderRadius: radius, backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', ...style }} />;
}

const abs: CSSProperties = { position: 'absolute' };
const fill: CSSProperties = { position: 'absolute', inset: 0 };
const centered: CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center' };

function Pencil({ style }: { style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      style={{
        ...centered, width: 14, height: 14, borderRadius: 999, color: '#fff',
        border: '1px solid rgba(255,255,255,0.75)', background: 'rgba(14,18,32,0.72)', ...style,
      }}
    >
      <PencilIcon width={8} height={8} />
    </span>
  );
}

function Btn({
  href, onClick, bottom, icon, iconLeft, danger, children,
}: {
  href?: string; onClick?: () => void; bottom: number; icon: ReactNode; iconLeft: number; danger?: boolean; children: ReactNode;
}) {
  const inner = (
    <>
      <span style={{ ...abs, left: iconLeft, top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>{icon}</span>
      <span style={{ fontWeight: danger ? 500 : 600 }}>{children}</span>
    </>
  );
  const css: CSSProperties = { ...centered, position: 'relative', zIndex: 10, width: '100%', height: '100%', fontSize: 16, color: '#fff' };
  return (
    <div style={{ ...abs, left: 20, width: 253, height: 43.75, bottom }}>
      <Glass
        refract={REFRACT_SMALL} radius={10} bezel={10} refraction={11}
        style={{ ...fill, background: danger ? 'rgba(255,17,17,0.06)' : FILL, boxShadow: rim(0.24, 0.2, 0.1, 0.1) }}
      />
      {href ? <Link href={href} onClick={onClick} style={css}>{inner}</Link> : <button onClick={onClick} style={css}>{inner}</button>}
    </div>
  );
}

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, notifications, clearNotifications, avatar, cycleAvatar, logout, user } = useApp();
  const close = () => setSidebarOpen(false);

  // true once the slide-in has finished (refraction is only mounted while the panel is at rest)
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!sidebarOpen) { setSettled(false); return; }
    const t = setTimeout(() => setSettled(true), 380);
    return () => clearTimeout(t);
  }, [sidebarOpen]);

  const line: CSSProperties = { ...abs, whiteSpace: 'nowrap', textAlign: 'center', fontWeight: 600, color: '#fff', pointerEvents: 'none', lineHeight: '25px' };
  const at = (x: number, y: number): CSSProperties => ({ left: x, top: y, transform: 'translate(-50%,-50%)' });
  const ellipsis: CSSProperties = { maxWidth: 270, overflow: 'hidden', textOverflow: 'ellipsis' };

  return (
    <div data-sidebar={sidebarOpen ? 'open' : 'closed'} style={{ ...fill, zIndex: 40, pointerEvents: sidebarOpen ? 'auto' : 'none' }}>
      {/* invisible tap-away area (the design has no dark scrim) */}
      <div onClick={close} style={fill} />

      <aside
        style={{
          ...abs, top: 0, bottom: 0, right: 3, width: 289,
          transform: sidebarOpen ? 'translate3d(0,0,0)' : 'translate3d(115%,0,0)',
          transition: 'transform 340ms cubic-bezier(.32,.72,0,1)',
          willChange: 'transform',
        }}
        inert={!sidebarOpen}
        aria-hidden={!sidebarOpen}
      >
        {/* ── Panel: 8% grey veil + background blur (soft left edge), then a refracting glass rim on top ── */}
        <div
          style={{
            ...abs, left: 0, right: 0, top: 0, bottom: 7, borderRadius: 27,
            background: 'rgba(217,217,217,0.08)',
            backdropFilter: 'blur(15px) saturate(1.1)', WebkitBackdropFilter: 'blur(15px) saturate(1.1)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0, #000 18px)', maskImage: 'linear-gradient(to right, transparent 0, #000 18px)',
          }}
        />
        <div aria-hidden style={{ ...abs, left: 0, right: 0, top: 0, bottom: 7, borderRadius: 27, pointerEvents: 'none', boxShadow: rim(0.05, 0.1, 0.02, 0.04) }} />

        {/* ── Close button ── */}
        <button onClick={close} aria-label="Close" style={{ ...abs, left: 9, top: 28, width: 33, height: 34 }}>
          <Glass refract={REFRACT_SMALL} radius={16} bezel={8} refraction={9} style={{ ...fill, background: FILL, boxShadow: `${rim(0.3, 0.25, 0.12, 0.12)}, ${DROP}` }} />
          <span style={{ ...centered, position: 'relative', zIndex: 10, width: '100%', height: '100%', color: '#d9d9d9' }}>
            <ChevronRight width={17} height={17} strokeWidth={1.6} />
          </span>
        </button>

        {/* ── Avatar ── */}
        <div style={{ ...abs, ...centered, left: 78, top: 41, width: 143, height: 143, borderRadius: 999, background: '#000', fontSize: 80, lineHeight: 1 }}>
          {AVATARS[avatar % AVATARS.length]}
        </div>
        <button onClick={cycleAvatar} aria-label="Change avatar" style={{ ...abs, left: 191, top: 49, padding: 0, width: 14, height: 14 }}>
          <span style={{ ...abs, inset: -10 }} />
          <Pencil />
        </button>

        {/* ── Name / college / city (each line is centred where the design centres it) ── */}
        <Link href="/profile" onClick={close} aria-label="Open profile" style={{ ...abs, left: 0, right: 0, top: 198, height: 96 }} />
        <div style={{ ...line, ...at(149.5, 218.5), fontSize: 32 }}>
          <span style={{ position: 'relative', display: 'inline-block', maxWidth: 262, verticalAlign: 'top' }}>
            <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</span>
            <Pencil style={{ position: 'absolute', right: -13, top: -4 }} />
          </span>
        </div>
        <div style={{ ...line, ...ellipsis, ...at(145.5, 251.5), fontSize: 24 }}>{user?.college}</div>
        <div style={{ ...line, ...ellipsis, ...at(142, 276.5), fontSize: 14 }}>{user?.city}</div>

        {/* ── Notifications card ── */}
        <div style={{ ...abs, left: 22, top: 300, width: 254, height: 'min(308px, calc(100% - 490px))' }}>
          <Glass
            refract={false} radius={20} bezel={20} refraction={18}
            style={{ ...fill, background: 'rgba(255,255,255,0.02)', boxShadow: `${rim(0.22, 0.3, 0.08, 0.12)}, ${DROP}` }}
          />
          {/* always mounted (so its map is built once, while idle) but invisible — and therefore not painted — until the slide has finished */}
          <LiquidGlass
            saturation={1} radius={20} bezel={20} refraction={18}
            style={{ ...fill, pointerEvents: 'none', background: 'transparent', boxShadow: 'none', opacity: settled ? 1 : 0, transition: 'opacity 320ms ease-out' }}
          />
          <div style={{ ...abs, ...centered, left: 0, right: 0, top: 18, height: 20, gap: 3, paddingLeft: 4, fontSize: 14, fontWeight: 600, color: '#fff', pointerEvents: 'none' }}>
            <BellIcon width={12} height={12} /> Notifications
          </div>
          {notifications.length > 0 && (
            <button onClick={clearNotifications} style={{ ...abs, left: 199, top: 10, width: 37, height: 16, fontSize: 8, fontWeight: 600, color: '#fff' }}>
              <Glass refract={REFRACT_SMALL} radius={16} bezel={7} refraction={5} style={{ ...fill, background: FILL, boxShadow: `${rim(0.3, 0.2, 0.12, 0.12)}, ${DROP}` }} />
              <span style={{ position: 'relative', zIndex: 10 }}>Clear</span>
            </button>
          )}
          {notifications.length === 0 ? (
            <p style={{ ...abs, left: 0, right: 0, top: 120, textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>You’re all caught up.</p>
          ) : (
            <ul className="no-scrollbar" style={{ ...abs, left: 18, right: 19, top: 53, bottom: 14, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 7, listStyle: 'none', margin: 0, padding: 0 }}>
              {notifications.map((n, i) => (
                <li key={`${i}-${n}`} style={{ ...centered, position: 'relative', flexShrink: 0, minHeight: 42, padding: '0 12px', textAlign: 'center', fontSize: 10.5, fontWeight: 600, lineHeight: '15px', color: '#fff' }}>
                  <Glass refract={REFRACT_SMALL} radius={15} bezel={13} refraction={12} style={{ ...fill, background: FILL, boxShadow: rim(0.3, 0.22, 0.14, 0.12) }} />
                  <span style={{ position: 'relative', zIndex: 10 }}>{n}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── Buttons ── */}
        <Btn href="/studio" onClick={close} bottom={121} iconLeft={12} icon={<BroadcastIcon width={22} height={22} strokeWidth={1.9} />}>Club Studio</Btn>
        <Btn href="/settings" onClick={close} bottom={68} iconLeft={14} icon={<GearIcon width={22} height={22} strokeWidth={1.9} />}>Settings & Privacy</Btn>
        <Btn onClick={logout} bottom={16} danger iconLeft={18} icon={<LogoutIcon width={22} height={22} strokeWidth={1.9} style={{ color: '#F23B45' }} />}>Log Out</Btn>
      </aside>
    </div>
  );
}
