import { Product } from "../types";
import TrendingProductCard from "./TrendingProductCard";

interface TrendingProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const TrendingProductGrid = ({ products, onProductClick }: TrendingProductGridProps) => {
  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-7xl mx-auto">
      {products.map((product: Product, index: number) => (
        <TrendingProductCard
          key={index}
          product={product}
          index={index}
          onClick={onProductClick}
        />
      ))}
    </div>
  );
};

export default TrendingProductGrid; 