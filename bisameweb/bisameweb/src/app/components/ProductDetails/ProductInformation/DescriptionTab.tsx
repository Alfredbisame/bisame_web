import ProductDescription from './ProductDescription';
import ProductFeatures from './ProductFeatures';
import SellerInformation from './SellerInformation';
import type { Product as LocalProduct } from './types';
import type { Product as SellerProduct } from '../hooks/useSellerData';

interface DescriptionTabProps {
  product: SellerProduct | null;
  isLoading: boolean;
  error: unknown;
}

const DescriptionTab = ({ product, isLoading, error }: DescriptionTabProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <ProductDescription 
        product={product as unknown as LocalProduct}
        isLoading={isLoading}
        error={error}
      />
      
      <ProductFeatures />
      
      <SellerInformation 
        product={product}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
};

export default DescriptionTab;
