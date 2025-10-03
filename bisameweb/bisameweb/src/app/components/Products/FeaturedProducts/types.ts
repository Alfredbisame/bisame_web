export interface ProductImage {
  image_link: string;
}

export interface Product {
  promoted: boolean | null;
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

export interface FeaturedProductsProps {
  maxProducts?: number;
  showHeader?: boolean;
  showViewAllLink?: boolean;
}

export interface FeaturedProductCardProps {
  product: Product;
  index: number;
  onClick: (product: Product) => void;
}

export interface FeaturedHeaderProps {
  showViewAllLink?: boolean;
}

export interface LoadingSkeletonProps {
  count?: number;
}

export interface StarRatingProps {
  rating?: number;
  showLabel?: boolean;
} 