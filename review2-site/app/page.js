import ItemCard from '../components/ItemCard';
import { loadItems } from '../lib/supabaseServer';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const items = await loadItems();
  return (
    <>
      <section className="hero">
        <span className="pill">Two layers. Better reviews.</span>
        <h1>Review the experience. Then review the review.</h1>
        <p>Rate restaurants and movies, then judge whether an individual review is useful, fair, clear, and credible. Review² never assigns a personal score to the reviewer.</p>
      </section>
      <section className="section">
        <div className="row">
          <div>
            <h2>Trending now</h2>
            <div className="muted">Live content from your Review² database.</div>
          </div>
        </div>
        {items.length ? <div className="grid">{items.map((i) => <ItemCard key={i.id} item={i} />)}</div> : <div className="notice">No restaurants or movies have been added yet.</div>}
      </section>
    </>
  );
}
