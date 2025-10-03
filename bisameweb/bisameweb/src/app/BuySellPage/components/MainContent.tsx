import { Product } from '../types';
import SearchSort from '../../components/Products/SearchSort';
import FilterPage from '../../components/ShopSideBar/FilterPage';
import AllProducts from '../../components/Products/AllProducts ';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import EmptyState from './EmptyState';

interface MainContentProps {
  products: Product[] | undefined;
  error: Error | null;
  isLoading: boolean;
  hasData: boolean;
  category: string | null;
  subcategory: string | null;
}

const MainContent = ({
  products,
  error,
  isLoading,
  hasData,
  category,
  subcategory
}: MainContentProps) => {
  return (
    <div className="w-full md:w-2/3">
      <SearchSort />
      <FilterPage />
      
      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : !hasData ? (
        <EmptyState category={category} subcategory={subcategory} />
      ) : (
        <AllProducts products={products!} />
      )}
    </div>
  );
};

export default MainContent; 