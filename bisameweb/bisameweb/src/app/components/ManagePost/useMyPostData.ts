import useSWR from 'swr';
import { MyPostResponse, Product } from './types';

interface ApiProductItem {
  _id?: { $oid: string };
  pageid?: string;
  title?: string;
  image?: Array<{ image_link: string }>;
  description?: string;
  location?: string;
  price?: string;
  promoted?: boolean;
}

function mapToProductArray(items: ApiProductItem[]): Product[] {
  return items.map((item) => ({
    id: item._id?.$oid || item.pageid || '',
    name: item.title || '',
    image: item.image && item.image.length > 0 ? item.image[0].image_link : '',
    description: item.description || '',
    location: item.location || '',
    price: item.price || '',
    // badge: item.promoted
    //   ? {
    //       text: 'Promoted',
    //       color: '#FFD700', // gold as a default badge color
    //     }
    //   : undefined,
  }));
}

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) throw new Error('Failed to fetch MyPost data');
  return res.json();
});

export function useMyPostData() {
  const { data, error, isLoading } = useSWR('/api/Dashboard/MyPost', fetcher, {
    dedupingInterval: 2 * 60 * 60 * 1000, // 2 hours
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  let mapped: MyPostResponse | null = null;
  if (data) {
    const activeArr = [
      ...(Array.isArray(data.active) ? data.active : []),
      ...(Array.isArray(data.Active) ? data.Active : []),
    ];
    const closedArr = [
      ...(Array.isArray(data.closed) ? data.closed : []),
      ...(Array.isArray(data.Closed) ? data.Closed : []),
    ];
    mapped = {
      reviewing: mapToProductArray(data.reviewing || []),
      active: mapToProductArray(activeArr),
      update: mapToProductArray(data.update || []),
      declined: mapToProductArray(data.declined || []),
      closed: mapToProductArray(closedArr),
    };
  }

  return {
    data: mapped,
    loading: isLoading,
    error: error ? error.message : null,
  };
} 