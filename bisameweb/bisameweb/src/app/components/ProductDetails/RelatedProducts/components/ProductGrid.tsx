"use client";

import { useRouter } from 'next/navigation';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  const router = useRouter();

  const handleProductClick = (product: Product) => {
    if (product._id?.$oid) {
      localStorage.setItem('selectedProductId', product._id.$oid);
      router.push('/ProductDetails');
    }
  };

  return (
    <div className="max-w-8xl mx-auto p-2 sm:px-6 md:px-52 lg:px-52">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4">Related Products</h2>
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {products.map((product: Product, index: number) => (
          <ProductCard
            key={product.pageid || product._id?.$oid}
            product={product}
            onClick={handleProductClick}
            priority={index < 4} // Prioritize first 4 images for loading
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
