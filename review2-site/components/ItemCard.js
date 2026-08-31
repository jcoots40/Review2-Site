import Link from 'next/link';

export default function ItemCard({ item }) {
  const ratingText = item.reviewCount ? item.rating.toFixed(1) : 'New';
  return (
    <article className="card">
      <span className="pill">{item.type}</span>
      <h3>{item.name}</h3>
      <div className="muted">{item.subtitle}</div>
      <p>{item.description}</p>
      <div className="row">
        <span className="stars">
          ★ {ratingText}{' '}
          <span className="muted">({item.reviewCount} reviews)</span>
        </span>
        <Link className="btn" href={`/item/${item.id}`}>View reviews</Link>
      </div>
    </article>
  );
}
