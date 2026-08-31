import ItemCard from '../../components/ItemCard';
import { loadItems } from '../../lib/supabaseServer';

export const dynamic = 'force-dynamic';

export default async function Movies() {
  const list = await loadItems('movie');
  return (
    <section className="section">
      <h1>Movies</h1>
      <p className="muted">Browse movies and see ratings based on real Review² reviews.</p>
      {list.length ? <div className="grid">{list.map((i) => <ItemCard key={i.id} item={i} />)}</div> : <div className="notice">No movies have been added yet.</div>}
    </section>
  );
}
