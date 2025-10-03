export type TabType = 'ACTIVE' | 'REVIEW' | 'DECLINED' | 'UPDATE' | 'CLOSED';

export interface Product {
  id: string;
  name: string;
  image: string | { image_link: string }[] | string[];
  description: string;
  location: string;
  price: string;
  badge?: {
    text: string;
    color: string;
  };
}

export interface MyPostResponse {
  reviewing: Product[];
  active: Product[];
  update: Product[];
  declined: Product[];
  closed: Product[];
}
