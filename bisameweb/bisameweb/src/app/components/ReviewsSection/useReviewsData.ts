import useSWR from 'swr';
import type { ReviewsResponse, Reply } from './types';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'short' });
  const year = date.getFullYear();
  return `${day} ${month}, ${year}`;
}

function ceilToOneDecimal(num: number): number {
  return Math.ceil(num) * 1.0;
}

function capitalizeWords(str: string): string {
  return str.replace(/\b\w+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) throw new Error('Failed to fetch Reviews data');
  return res.json();
});

export function useReviewsData() {
  const { data, error, isLoading } = useSWR<ReviewsResponse>('/api/Dashboard/Reviews', fetcher, {
    dedupingInterval: 2 * 60 * 60 * 1000, // 2 hours
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  let mapped: ReviewsResponse | null = null;
  if (data) {
    mapped = {
      reviews: Array.isArray(data.reviews) ? data.reviews.map((item) => ({
        reviewid: item.reviewid,
        name: capitalizeWords(item.name),
        profile: item.profile,
        productname: item.productname,
        image: item.image,
        description: item.description,
        price: item.price,
        comment: item.comment,
        rating: item.rating,
        postdate: formatDate(item.postdate),
        reply: Array.isArray(item.reply)
          ? item.reply.map((r: Reply) => ({
              userid: r.userid,
              reply: r.reply,
              postdate: formatDate(r.postdate),
              name: capitalizeWords(r.name),
              profile: r.profile,
            }))
          : [],
      })) : [],
      total: data.total,
      average_rating: ceilToOneDecimal(data.average_rating),
    };
  }

  return {
    data: mapped,
    loading: isLoading,
    error: error ? error.message : null,
  };
} 