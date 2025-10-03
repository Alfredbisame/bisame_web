export type TabType = 'DESCRIPTION' | 'ADDITIONAL INFORMATION' | 'REVIEW';

export interface ProductImage {
  image_link: string;
}

export interface Product {
  _id: {
    $oid: string;
  };
  title: string;
  image: ProductImage[];
  price: string;
  location: string;
  phone: string;
  userid: string;
  category: string;
  description: string;
  brand?: string;
  availability?: string;
  rating?: number;
  reviews?: number;
  info?: {
    name: string;
    image: string;
    upgrade: string;
    date: string;
  };
}
