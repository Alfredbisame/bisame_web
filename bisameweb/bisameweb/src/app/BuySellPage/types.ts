// Product-related types for BuySellPage
export interface ProductImage {
  image_link: string;
}

export interface Product {
  promoted: boolean;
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

export interface BuySellPageParams {
  category: string | null;
  subcategory: string | null;
} 