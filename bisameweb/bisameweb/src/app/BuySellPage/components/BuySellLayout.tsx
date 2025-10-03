import { Product } from '../types';
import Sidebar from './Sidebar';
import MainContent from './MainContent';

interface BuySellLayoutProps {
  products: Product[] | undefined;
  error: Error | null;
  isLoading: boolean;
  hasData: boolean;
  category: string | null;
  subcategory: string | null;
}

const BuySellLayout = ({
  products,
  error,
  isLoading,
  hasData,
  category,
  subcategory
}: BuySellLayoutProps) => {
  return (
    <main className="min-h-screen">
      <div className="flex flex-col md:flex-row gap-4 p-4 px-4 md:px-52">
        <Sidebar />
        <MainContent 
          products={products}
          error={error}
          isLoading={isLoading}
          hasData={hasData}
          category={category}
          subcategory={subcategory}
        />
      </div>
    </main>
  );
};

export default BuySellLayout; 