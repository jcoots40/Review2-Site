import { notFound } from 'next/navigation';
import ReviewQualityForm from '../../../components/ReviewQualityForm';
import WriteReviewForm from '../../../components/WriteReviewForm';
import { supabaseServer } from '../../../lib/supabaseServer';

export const dynamic = 'force-dynamic';

function memberLabel(userId) {
  return `Community member ${userId.slice(0, 6)}`;
}

export default async function ItemPage({ params }) {
  const { id } = await params;
  const supabase = supabaseServer();
  if (!supabase) return <section className="section"><div className="notice">Database connection unavailable.</div></section>;

  const { data: item } = await supabase
    .from('items')
    .select('id,type,name,subtitle,description')
    .eq('id', id)
    .maybeSingle();

  if (!item) return notFound();

  const { data: reviews } = await supabase
    .from('reviews')
    .select('id,user_id,rating,body,created_at')
    .eq('item_id', id)
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  const reviewList = reviews || [];
  const reviewIds = reviewList.map((r) => r.id);
  let qualityRows = [];
  if (reviewIds.length) {
    const { data } = await supabase
      .from('review_ratings')
      .select('review_id,useful,fair,clear,credible')
      .in('review_id', reviewIds);
    qualityRows = data || [];
  }

  const experienceRating = reviewList.length
    ? reviewList.reduce((sum, r) => sum + r.rating, 0) / reviewList.length
    : 0;

  return (
    <section className="section">
      <span className="pill">{item.type}</span>
      <h1>{item.name}</h1>
      <div className="muted">{item.subtitle}</div>
      <p>{item.description}</p>
      <div className="stars">★ {reviewList.length ? experienceRating.toFixed(1) : 'New'} <span className="muted">({reviewList.length} experience reviews)</span></div>

      <h2 style={{ marginTop: 30 }}>Write your review</h2>
      <WriteReviewForm itemId={item.id} />

      <h2 style={{ marginTop: 30 }}>Community reviews</h2>
      {reviewList.length ? reviewList.map((r) => {
        const ratings = qualityRows.filter((q) => q.review_id === r.id);
        const quality = ratings.length
          ? ratings.reduce((sum, q) => sum + (q.useful + q.fair + q.clear + q.credible) / 4, 0) / ratings.length
          : 0;
        return (
          <article className="review" key={r.id}>
            <div className="row">
              <div>
                <strong>{memberLabel(r.user_id)}</strong>
                <div className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
              </div>
              <span className="pill">Review quality {ratings.length ? quality.toFixed(1) : 'Not rated'} · {ratings.length} ratings</span>
            </div>
            <p>{r.body}</p>
            <details>
              <summary className="btn" style={{ display: 'inline-block' }}>Rate this review</summary>
              <div style={{ marginTop: 12 }}><ReviewQualityForm reviewId={r.id} /></div>
            </details>
          </article>
        );
      }) : <div className="notice">No reviews yet. Be the first to review this experience.</div>}
    </section>
  );
}
