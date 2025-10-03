import { useSearchParams } from 'next/navigation';
import useSWR from 'swr';
import { Product } from '../types/product';

const fetcher = async (url: string): Promise<Product[]> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  const data = await response.json();
  return Array.isArray(data)
    ? data.map((item: Record<string, unknown>) => ({
        ...item,
        image: Array.isArray(item.image) ? item.image : [],
        price: typeof item.price === 'string' ? item.price : 'N/A',
      }) as Product)
    : [];
};

export function useFeaturedProductsData() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');
  const subcategory = searchParams.get('subcategory');

  const apiUrl = `/api/productspage/featuredproducts${category ? `?category=${encodeURIComponent(category)}${subcategory ? `&subcategory=${encodeURIComponent(subcategory)}` : ''}` : ''}`;

  const swrResponse = useSWR<Product[]>(
    apiUrl,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateIfStale: false,
      dedupingInterval: 60000, // 1 minute
      shouldRetryOnError: true,
      errorRetryCount: 3
    }
  );

  return {
    ...swrResponse,
    category,
    subcategory,
  };
} 