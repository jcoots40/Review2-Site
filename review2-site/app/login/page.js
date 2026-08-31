'use client';
import {useState} from 'react';import {supabaseBrowser} from '../../lib/supabase';
'use client';

import { useEffect, useState } from 'react';
import { supabaseBrowser } from '../../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const supabase = supabaseBrowser();
    if (!supabase) return;

    async function finishLogin() {
      const url = new URL(window.location.href);
      const code = url.searchParams.get('code');

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          setMessage(error.message);
          return;
        }

        window.history.replaceState({}, '', '/login');
        setMessage('You are logged in. You can return to the site.');
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        setMessage('You are logged in. You can return to the site.');
      }
    }

    finishLogin();
  }, []);

  async function send(e) {
    e.preventDefault();

    const supabase = supabaseBrowser();

    if (!supabase) {
      setMessage('The database connection is not available.');
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });

    setMessage(
      error ? error.message : 'Check your email for the secure sign-in link.'
    );
  }

  return (
    <section className="section" style={{ maxWidth: 560 }}>
      <h1>Login</h1>

      <p className="muted">
        No password required. Users can sign in by secure email link.
      </p>

      <form className="form stack" onSubmit={send}>
        <label>
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>

        <button className="btn primary" type="submit">
          Send sign-in link
        </button>

        {message && <div className="notice">{message}</div>}
      </form>
    </section>
  );
}
