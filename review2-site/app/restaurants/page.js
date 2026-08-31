import ItemCard from '../../components/ItemCard';
import { loadItems } from '../../lib/supabaseServer';

export const dynamic = 'force-dynamic';

export default async function Restaurants() {
  const list = await loadItems('restaurant');
  return (
    <section className="section">
      <h1>Restaurants</h1>
      <p className="muted">Browse restaurants and see ratings based on real Review² reviews.</p>
      {list.length ? <div className="grid">{list.map((i) => <ItemCard key={i.id} item={i} />)}</div> : <div className="notice">No restaurants have been added yet.</div>}
    </section>
  );
}
