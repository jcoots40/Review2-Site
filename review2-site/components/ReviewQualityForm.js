'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '../lib/supabase';

export default function ReviewQualityForm({ reviewId }) {
  const router = useRouter();
  const [values, setValues] = useState({ useful: 5, fair: 5, clear: 5, credible: 5 });
  const [message, setMessage] = useState('');

  async function submit(e) {
    e.preventDefault();
    const supabase = supabaseBrowser();
    if (!supabase) {
      setMessage('The database connection is not available.');
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setMessage('Please log in before rating a review.');
      return;
    }

    const { error } = await supabase.from('review_ratings').upsert(
      { review_id: reviewId, user_id: user.id, ...values },
      { onConflict: 'review_id,user_id' }
    );

    setMessage(error ? error.message : 'Your review-quality rating was saved.');
    if (!error) router.refresh();
  }

  return (
    <form className="form stack" onSubmit={submit}>
      <div className="notice">You are rating this specific review, not the person who wrote it.</div>
      {[['useful','Useful'],['fair','Fair & balanced'],['clear','Clear & well-written'],['credible','Credible / supported']].map(([key,label]) => (
        <label key={key}>
          {label}
          <select value={values[key]} onChange={(e) => setValues({ ...values, [key]: Number(e.target.value) })}>
            {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
          </select>
        </label>
      ))}
      <button className="btn primary" type="submit">Rate this review</button>
      {message && <div className="muted">{message}</div>}
    </form>
  );
}
