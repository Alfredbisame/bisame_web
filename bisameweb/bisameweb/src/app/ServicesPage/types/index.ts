import { ProductImage } from '../../types/product';

export interface Service {
  promoted?: boolean | null;
  _id: {
    $oid: string;
  };
  pageid: string;
  title: string;
  image: ProductImage[];
  price: string;
  location: string;
  description: string;
  category: string;
  subcategory: string;
  userid: string;
}

export interface ServiceSearchParams {
  name?: string;
  location?: string;
  cat?: string;
} 