import React from 'react';
import SavedProductCard from './SavedProductCard';

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  location: string;
  description: string;
  badge?: {
    text: string;
    color: string;
  };
}

interface SavedProductsGridProps {
  products: Product[];
  deletingId: string | null;
  onDelete: (productId: string) => void;
  onProductClick: (productId: string, e: React.MouseEvent) => void;
}

const SavedProductsGrid: React.FC<SavedProductsGridProps> = ({ products, deletingId, onDelete, onProductClick }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {products.map((product) => (
      <SavedProductCard
        key={product.id}
        product={product}
        onProductClick={onProductClick}
      />
    ))}
  </div>
);

export default SavedProductsGrid; 