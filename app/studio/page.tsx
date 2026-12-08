'use client';

import { useState } from 'react';
import { Link } from 'next-view-transitions';
import { RUN_OF_SHOW } from '@/lib/data';
import { useApp } from '@/lib/store';
import { BackButton, SectionHeader, cn } from '@/components/ui';
import { CheckIcon, PlusIcon } from '@/components/Icons';

export default function Studio() {
  const { tasks, toggleTask, addTask } = useApp();
  const [showAll, setShowAll] = useState(false);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');

  const done = tasks.filter((t) => t.done).length;
  const pct = Math.round((done / tasks.length) * 100);
  const visible = showAll ? tasks : tasks.filter((t) => t.today);

  const submit = () => {
    if (!title.trim()) return;
    addTask(title.trim());
    setTitle('');
    setAdding(false);
  };

  return (
    <div className="px-6 pb-28 pt-[58px]">
      <div className="flex items-center gap-3">
        <BackButton />
        <div className="glass-pill flex h-[46px] flex-1 items-center px-5 text-[16px] font-medium">Club Studio</div>
      </div>

      <h1 className="mt-6 text-[34px] font-bold tracking-tight">Event</h1>
      <p className="text-[16px] leading-snug text-muted">Designing for the Real World<br />(Design Workshop)</p>

      <div className="glass relative mt-4 rounded-[26px] p-5">
        <div className="text-[12px] font-medium uppercase tracking-wide text-muted">Event readiness</div>
        <div className="mt-1 flex items-center gap-5">
          <div className="text-[44px] font-bold leading-none">{pct}%</div>
          <div className="text-[14px] text-muted">{done} of {tasks.length} key moments ready</div>
        </div>
        <div className="mt-4 h-[5px] rounded-full bg-white/15">
          <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <button onClick={() => setAdding(true)} aria-label="Add task" className="glass-pill absolute right-4 top-4 flex h-8 w-8 items-center justify-center">
          <PlusIcon width={16} height={16} />
        </button>
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="h-section">{showAll ? 'All tasks' : 'Today’s plan'}</h2>
          <button onClick={() => setShowAll((v) => !v)} className="text-[14px] font-semibold text-accent">
            {showAll ? 'Today only' : 'View all'}
          </button>
        </div>
        <div className="space-y-3">
          {visible.map((t) => (
            <button key={t.id} onClick={() => toggleTask(t.id)} className="glass flex w-full items-center gap-4 rounded-[22px] px-4 py-4 text-left">
              <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-full border', t.done ? 'border-white/40 bg-white/15' : 'border-accent/70')}>
                {t.done ? <CheckIcon width={14} height={14} /> : <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn('block truncate text-[16px] font-semibold', t.done && 'text-white/70 line-through decoration-white/30')}>{t.title}</span>
                <span className="block truncate text-[13px] text-muted">{t.meta}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionHeader title="Plan at a glance" />
        <div className="glass rounded-[26px] px-5 py-1">
          {RUN_OF_SHOW.map((r, i) => (
            <div key={r.time} className={cn('flex gap-5 py-4', i > 0 && 'border-t border-white/10')}>
              <div className="w-11 shrink-0 text-[15px] font-bold text-accent">{r.time}</div>
              <div>
                <div className="text-[16px] font-semibold">{r.title}</div>
                <div className="text-[13px] text-muted">{r.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-4 flex items-center justify-between">
        <Link href="/studio/new" className="text-[14px] font-semibold text-accent">Create a new event</Link>
        <button onClick={() => setAdding(true)} className="glass-pill flex h-[42px] items-center px-6 text-[15px] font-semibold">New task</button>
      </div>

      {adding && (
        <div className="absolute inset-0 z-50 flex items-end bg-black/50" onClick={() => setAdding(false)}>
          <div onClick={(e) => e.stopPropagation()} className="glass w-full rounded-b-none rounded-t-[32px] bg-[#101830]/90 p-6 pb-8">
            <div className="text-[18px] font-bold">New task</div>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="e.g. Confirm catering"
              className="glass-pill mt-4 h-12 w-full bg-transparent px-5 text-[16px] outline-none placeholder:text-white/40"
            />
            <button onClick={submit} className="btn-glass mt-4 text-accent">Add task</button>
          </div>
        </div>
      )}
    </div>
  );
}
