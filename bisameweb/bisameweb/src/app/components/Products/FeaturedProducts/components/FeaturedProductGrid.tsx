import { Product } from "../types";
import FeaturedProductCard from "./FeaturedProductCard";

interface FeaturedProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const FeaturedProductGrid = ({ products, onProductClick }: FeaturedProductGridProps) => {
  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-4 gap-6">
      {products.map((product: Product, index: number) => (
        <FeaturedProductCard
          key={index}
          product={product}
          index={index}
          onClick={onProductClick}
        />
      ))}
    </div>
  );
};

export default FeaturedProductGrid; 