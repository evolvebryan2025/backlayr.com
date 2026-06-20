'use client';

import React, { useState, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eyebrow } from '@backlayr/ui';

// useSearchParams() requires a Suspense boundary in Next.js 14 App Router.
// LoginForm is the suspending component; LoginPage wraps it.
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        const destination = searchParams.get('from') ?? '/';
        router.push(destination);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(
          typeof data.error === 'string' && data.error
            ? data.error
            : 'Incorrect password.'
        );
        setPassword('');
        inputRef.current?.focus();
      }
    } catch {
      setError('Could not reach the server. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-dvh bg-nearBlack flex items-center justify-center px-4">
      <div className="w-full max-w-sm flex flex-col gap-8">
        {/* Brand mark */}
        <div className="flex flex-col gap-2">
          <span className="font-display font-black text-2xl tracking-tight text-offWhite">
            BACKLAYR
          </span>
          <Eyebrow>Document Library</Eyebrow>
        </div>

        {/* Card */}
        <div className="bg-panel border border-mutedLime border-opacity-30 rounded-xl p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h1 className="font-display font-black text-offWhite text-xl tracking-tight">
              Partner access
            </h1>
            <p className="font-body text-sm text-offWhite opacity-50">
              Enter your access password to view and download documents.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="font-mono text-xs text-mutedLime uppercase tracking-widest"
              >
                Password
              </label>
              <input
                id="password"
                ref={inputRef}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                autoFocus
                disabled={loading}
                placeholder="Enter access password"
                className={[
                  'w-full bg-nearBlack border rounded-lg px-4 py-3 font-body text-sm text-offWhite placeholder-mutedLime placeholder-opacity-40 outline-none transition-all duration-150',
                  'focus:border-lime focus:ring-1 focus:ring-lime',
                  'disabled:opacity-40',
                  error
                    ? 'border-red-500 border-opacity-70'
                    : 'border-mutedLime border-opacity-40 hover:border-mutedLime',
                ].join(' ')}
              />
              {error && (
                <p
                  className="font-mono text-xs text-red-400"
                  role="alert"
                  aria-live="assertive"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-lime text-nearBlack font-display font-black text-sm rounded-lg hover:bg-opacity-90 active:scale-[0.98] transition-all duration-150 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
            >
              {loading ? 'Verifying...' : 'Access library'}
            </button>
          </form>
        </div>

        <p className="font-mono text-xs text-mutedLime opacity-40 text-center">
          The build layer behind your brand.
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh bg-nearBlack flex items-center justify-center px-4">
          <span className="font-mono text-xs text-mutedLime opacity-50">Loading...</span>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
