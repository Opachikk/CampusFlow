'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_USER, EVENTS, SEED_NOTIFICATIONS, SEED_TASKS, type CampusEvent, type Task, type User } from './data';

type Persisted = {
  user: User | null;
  accounts: User[];
  rsvps: string[];
  joinedClubs: string[];
  notifications: string[];
  tasks: Task[];
  customEvents: CampusEvent[];
  avatar: number;
  reminderMins: number;
  theme: string;
};

const DEFAULTS: Persisted = {
  user: null,
  accounts: [DEMO_USER],
  rsvps: [],
  joinedClubs: ['design-society'],
  notifications: SEED_NOTIFICATIONS,
  tasks: SEED_TASKS,
  customEvents: [],
  avatar: 1,
  reminderMins: 45,
  theme: 'midnight',
};

type Ctx = Persisted & {
  ready: boolean;
  events: CampusEvent[];
  findEvent: (id: string) => CampusEvent | undefined;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  login: (email: string) => boolean;
  signup: (u: User) => boolean;
  logout: () => void;
  updateUser: (p: Partial<User>) => void;
  rsvp: (id: string) => void;
  cancelRsvp: (id: string) => void;
  toggleClub: (id: string) => void;
  clearNotifications: () => void;
  toggleTask: (id: string) => void;
  addTask: (title: string) => void;
  addEvent: (e: Omit<CampusEvent, 'id' | 'going' | 'friends'>) => string;
  cycleAvatar: () => void;
  setReminderMins: (n: number) => void;
  setTheme: (id: string) => void;
  reset: () => void;
};

const AppCtx = createContext<Ctx | null>(null);
const KEY = 'campusflow:v2';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Persisted>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, ready]);

  const patch = useCallback((p: Partial<Persisted>) => setState((s) => ({ ...s, ...p })), []);

  const value = useMemo<Ctx>(() => {
    const events = [...EVENTS, ...state.customEvents];
    return {
      ...state,
      ready,
      events,
      findEvent: (id) => events.find((e) => e.id === id),
      sidebarOpen,
      setSidebarOpen,
      // Demo auth: accounts live on this device only. Real credential checks arrive with the backend.
      login: (email) => {
        const u = state.accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
        if (!u) return false;
        patch({ user: u });
        return true;
      },
      signup: (u) => {
        if (state.accounts.some((a) => a.email.toLowerCase() === u.email.toLowerCase())) return false;
        setState((s) => ({ ...s, accounts: [...s.accounts, u], user: u, rsvps: [], joinedClubs: [], customEvents: s.customEvents }));
        return true;
      },
      logout: () => {
        setSidebarOpen(false);
        patch({ user: null });
      },
      updateUser: (p) =>
        setState((s) => {
          if (!s.user) return s;
          const next = { ...s.user, ...p };
          return { ...s, user: next, accounts: s.accounts.map((a) => (a.email === next.email ? next : a)) };
        }),
      rsvp: (id) => setState((s) => (s.rsvps.includes(id) ? s : { ...s, rsvps: [...s.rsvps, id] })),
      cancelRsvp: (id) => setState((s) => ({ ...s, rsvps: s.rsvps.filter((x) => x !== id) })),
      toggleClub: (id) =>
        setState((s) => ({
          ...s,
          joinedClubs: s.joinedClubs.includes(id) ? s.joinedClubs.filter((x) => x !== id) : [...s.joinedClubs, id],
        })),
      clearNotifications: () => patch({ notifications: [] }),
      toggleTask: (id) => setState((s) => ({ ...s, tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),
      addTask: (title) =>
        setState((s) => ({ ...s, tasks: [...s.tasks, { id: `t${Date.now()}`, title, meta: 'Added just now', today: true, done: false }] })),
      addEvent: (e) => {
        const id = `custom-${Date.now()}`;
        setState((s) => ({ ...s, customEvents: [...s.customEvents, { ...e, id, going: 0, friends: [] }] }));
        return id;
      },
      cycleAvatar: () => setState((s) => ({ ...s, avatar: s.avatar + 1 })),
      setReminderMins: (n) => patch({ reminderMins: n }),
      setTheme: (id) => patch({ theme: id }),
      reset: () => setState((s) => ({ ...DEFAULTS, user: s.user, accounts: s.accounts, theme: s.theme })),
    };
  }, [state, ready, sidebarOpen, patch]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
