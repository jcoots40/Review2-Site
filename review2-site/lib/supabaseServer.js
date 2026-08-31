import { createClient } from '@supabase/supabase-js';

export function supabaseServer() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

export async function loadItems(type) {
  const supabase = supabaseServer();
  if (!supabase) return [];

  let query = supabase
    .from('items')
    .select('id,type,name,subtitle,description,created_at')
    .order('created_at', { ascending: true });
  if (type) query = query.eq('type', type);

  const { data: items, error } = await query;
  if (error || !items) return [];

  const ids = items.map((item) => item.id);
  if (!ids.length) return [];

  const { data: reviews } = await supabase
    .from('reviews')
    .select('item_id,rating')
    .eq('status', 'published')
    .in('item_id', ids);

  return items.map((item) => {
    const itemReviews = (reviews || []).filter((r) => r.item_id === item.id);
    const reviewCount = itemReviews.length;
    const rating = reviewCount
      ? itemReviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
      : 0;
    return { ...item, rating, reviewCount };
  });
}
