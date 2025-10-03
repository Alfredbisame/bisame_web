import useSWR from 'swr';

export interface PostUpdateInfo {
  _id: { $oid: string };
  pageid: string;
  userid: string;
  title: string;
  category: string;
  subcategory: string;
  childcategory: string;
  description: string;
  price: string;
  promoted: string;
  pageview: string;
  location: string;
  make: string;
  model: string;
  year: string;
  transmission: string;
  drivetrain: string;
  fuel: string;
  condition: string;
  color: string;
  mileage: string;
  exchange: string;
  seats: string;
  cylinders: string;
  engine: string;
  phone: string;
  nogotiable: string;
  image: Array<{ image_link: string }>;
  addimage: any[];
  testimonials: any[];
  shops: any[];
  info: {
    name: string;
    image: string;
    upgrade: string;
    date: string;
  };
  status: string;
  message: string;
  postdate: string;
  updatepostdate: string;
}

const fetcher = async (url: string) => {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || 'Failed to fetch post update data');
  }
  return response.json();
};

export function usePostUpdateFetch(id: string | undefined) {
  const shouldFetch = Boolean(id);
  const { data, error, isLoading } = useSWR<PostUpdateInfo>(
    shouldFetch ? `/api/Dashboard/MyPost/PostUpdateFetch/${id}` : null,
    fetcher
  );

  return {
    data,
    loading: isLoading,
    error: error ? error.message : null,
  };
} 