'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '../lib/supabase';

export default function WriteReviewForm({ itemId }) {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (body.trim().length < 15) {
      setMessage('Please write at least 15 characters.');
      return;
    }

    const supabase = supabaseBrowser();
    if (!supabase) {
      setMessage('The database connection is not available.');
      return;
    }

    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setSaving(false);
      setMessage('Please log in before publishing a review.');
      return;
    }

    const { error } = await supabase.from('reviews').insert({
      item_id: itemId,
      user_id: user.id,
      rating,
      body: body.trim()
    });

    setSaving(false);
    if (error) {
      setMessage(error.message);
      return;
    }

    setBody('');
    setRating(5);
    setMessage('Your review was published.');
    router.refresh();
  }

  return (
    <form className="form stack" onSubmit={submit}>
      <div className="notice">Rate the restaurant or movie here. Other members can later rate the quality of this specific review.</div>
      <label>
        Experience rating
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
        </select>
      </label>
      <label>
        Your review
        <textarea rows="5" value={body} onChange={(e) => setBody(e.target.value)} placeholder="What should other people know?" />
      </label>
      <button className="btn primary" type="submit" disabled={saving}>{saving ? 'Publishing…' : 'Publish review'}</button>
      {message && <div className="muted">{message}</div>}
    </form>
  );
}
