import useSWR from 'swr';

interface SavedProduct {
  id: string;
  pageid?: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  location: string;
  description: string;
  badge?: {
    text: string;
    color: string;
  };
}

interface SavedResponse {
  products: SavedProduct[];
  totalCount: number;
}

interface RawSavedItem {
  _id?: { $oid?: string };
  pageid?: string;
  id?: string;
  title?: string;
  name?: string;
  image?: Array<{ image_link?: string }> | string;
  price?: number | string;
  rating?: number;
  reviews?: number;
  location?: string;
  description?: string;
  badge?: {
    text?: string;
    color?: string;
  };
}

function mapToSavedProductArray(items: RawSavedItem[]): SavedProduct[] {
  return (items || [])
    .filter((item): item is RawSavedItem => !!item && typeof item === 'object')
    .map((item) => ({
      id: item.pageid || item._id?.$oid || item.id || '',
      pageid: item.pageid,
      name: item.title || item.name || '',
      image: Array.isArray(item.image) && item.image.length > 0 ? item.image[0].image_link || '' : (typeof item.image === 'string' ? item.image : ''),
      price: typeof item.price === 'number' ? item.price : (typeof item.price === 'string' ? parseFloat(item.price) || 0 : 0),
      rating: item.rating || 0,
      reviews: item.reviews || 0,
      location: item.location || '',
      description: item.description || '',
      badge: item.badge ? {
        text: item.badge.text || '',
        color: item.badge.color || '#FFD700',
      } : undefined,
    }));
}

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) throw new Error('Failed to fetch Saved data');
  return res.json();
});

export function useSavedData() {
  const { data, error, isLoading } = useSWR('/api/Dashboard/Saved', fetcher, {
    dedupingInterval: 2 * 60 * 60 * 1000, // 2 hours
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  let mapped: SavedResponse | null = null;
  if (data) {
    mapped = {
      products: mapToSavedProductArray(data.products || data || []),
      totalCount: data.totalCount || (data.products || data || []).length,
    };
  }

  return {
    data: mapped,
    loading: isLoading,
    error: error ? error.message : null,
  };
} 