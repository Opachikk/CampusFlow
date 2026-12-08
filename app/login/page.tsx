'use client';

import { useState } from 'react';
import { Link } from 'next-view-transitions';
import { DEMO_USER } from '@/lib/data';
import { useApp } from '@/lib/store';
import { Field } from '@/components/ui';

export default function Login() {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter your college email.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    if (!login(email)) return setError('No account found for that email. Create one below.');
  };

  return (
    <div className="px-6 pb-10 pt-[96px]">
      <div className="text-[15px] font-semibold tracking-tight text-accent">CampusFlow</div>
      <h1 className="mt-3 text-[38px] font-bold leading-[1.05] tracking-tight">Welcome back.</h1>
      <p className="mt-2 text-[16px] text-muted">Your campus, in sync.</p>

      <div className="mt-9 space-y-4">
        <Field label="College email" value={email} onChange={setEmail} type="email" placeholder="you@college.edu" autoComplete="email" />
        <Field label="Password" value={password} onChange={setPassword} type="password" placeholder="••••••••" autoComplete="current-password" />
      </div>

      {error && <p className="mt-3 pl-2 text-[13px] text-red-300">{error}</p>}

      <button onClick={submit} className="btn-glass btn-primary mt-6">Sign in</button>

      <div className="my-5 flex items-center gap-3 text-[12px] text-muted">
        <span className="h-px flex-1 bg-white/10" /> or <span className="h-px flex-1 bg-white/10" />
      </div>

      <button onClick={() => login(DEMO_USER.email)} className="btn-glass text-white/90">Explore with a demo student</button>

      <p className="mt-8 text-center text-[14px] text-muted">
        New to CampusFlow?{' '}
        <Link href="/signup" className="font-semibold text-accent">Create account</Link>
      </p>
    </div>
  );
}
