'use client';

import { useState } from 'react';
import { Link } from 'next-view-transitions';
import { INTERESTS } from '@/lib/data';
import { useApp } from '@/lib/store';
import { ChevronLeft } from '@/components/Icons';
import { Field, cn } from '@/components/ui';

export default function Signup() {
  const { signup } = useApp();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [college, setCollege] = useState('');
  const [city, setCity] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [error, setError] = useState('');

  const next = () => {
    if (name.trim().length < 2) return setError('Tell us your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid college email.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setError('');
    setStep(2);
  };

  const finish = () => {
    if (college.trim().length < 2) return setError('Add your college.');
    const ok = signup({ name: name.trim(), email: email.trim(), college: college.trim(), city: city.trim() || 'On campus', interests });
    if (!ok) {
      setStep(1);
      setError('An account with this email already exists.');
    }
  };

  const toggle = (i: string) => setInterests((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]));

  return (
    <div className="px-6 pb-10 pt-[58px]">
      <div className="flex items-center justify-between">
        {step === 2 ? (
          <button onClick={() => { setStep(1); setError(''); }} className="glass-pill flex h-[34px] items-center gap-1 pl-2.5 pr-4 text-[15px] font-medium">
            <ChevronLeft width={16} height={16} /> Back
          </button>
        ) : (
          <Link href="/login" className="glass-pill flex h-[34px] items-center gap-1 pl-2.5 pr-4 text-[15px] font-medium">
            <ChevronLeft width={16} height={16} /> Sign in
          </Link>
        )}
        <div className="flex gap-1.5">
          {[1, 2].map((n) => (
            <span key={n} className={cn('h-1.5 rounded-full transition-all', step === n ? 'w-6 bg-accent' : 'w-1.5 bg-white/25')} />
          ))}
        </div>
      </div>

      {step === 1 ? (
        <>
          <h1 className="mt-10 text-[34px] font-bold leading-[1.1] tracking-tight">Create your<br />account.</h1>
          <p className="mt-2 text-[16px] text-muted">Use your college email so we can find your campus.</p>
          <div className="mt-8 space-y-4">
            <Field label="Full name" value={name} onChange={setName} placeholder="Aarav Sharma" autoComplete="name" />
            <Field label="College email" value={email} onChange={setEmail} type="email" placeholder="you@college.edu" autoComplete="email" />
            <Field label="Password" value={password} onChange={setPassword} type="password" placeholder="At least 6 characters" autoComplete="new-password" />
          </div>
          {error && <p className="mt-3 pl-2 text-[13px] text-red-300">{error}</p>}
          <button onClick={next} className="btn-glass btn-primary mt-6">Continue</button>
        </>
      ) : (
        <>
          <h1 className="mt-10 text-[34px] font-bold leading-[1.1] tracking-tight">Make it yours.</h1>
          <p className="mt-2 text-[16px] text-muted">We’ll tailor your For You feed.</p>
          <div className="mt-8 space-y-4">
            <Field label="College" value={college} onChange={setCollege} placeholder="Harvard University" />
            <Field label="City" value={city} onChange={setCity} placeholder="Cambridge, Massachusetts" />
          </div>
          <div className="mt-6 pl-2 text-[13px] font-medium text-muted">What are you into?</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <button key={i} onClick={() => toggle(i)} className={cn('chip', interests.includes(i) && 'chip-active')}>{i}</button>
            ))}
          </div>
          {error && <p className="mt-3 pl-2 text-[13px] text-red-300">{error}</p>}
          <button onClick={finish} className="btn-glass btn-primary mt-8">Create account</button>
        </>
      )}
    </div>
  );
}
