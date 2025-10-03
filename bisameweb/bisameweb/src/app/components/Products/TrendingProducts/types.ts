export interface Product {
  _id: {
    $oid: string;
  };
  title: string;
  image: Array<{ image_link: string }>;
  price: string;
  location: string;
  userid: string;
  category: string;
  description: string;
}

export interface TrendingProductsProps {
  maxProducts?: number;
  showHeader?: boolean;
  showViewAllLink?: boolean;
}

export interface ProductCardProps {
  product: Product;
  index: number;
  onClick: (product: Product) => void;
}

export interface TrendingHeaderProps {
  showViewAllLink?: boolean;
}

export interface LoadingSkeletonProps {
  count?: number;
} 