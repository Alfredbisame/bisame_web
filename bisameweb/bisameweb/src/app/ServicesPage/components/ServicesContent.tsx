import AllProducts from '../../components/Products/AllProducts ';
import SearchSort from '../../components/Products/SearchSort';
import FilterPage from '../../components/ShopSideBar/FilterPage';
import { Service } from '../types';

interface ServicesContentProps {
  services: Service[] | undefined;
  error: Error | null;
  isLoading: boolean;
  hasData: boolean;
  name: string;
  location: string;
  category?: string;
  subcategory?: string;
  child?: string;
}

const ServicesContent = ({ 
  services, 
  error, 
  isLoading, 
  hasData, 
  location,
  subcategory,
  child
}: ServicesContentProps) => {
  return (
    <div className="w-full md:w-2/3">
      <SearchSort />
      <FilterPage />
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 mt-4 rounded relative" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error.message}</span>
        </div>
      ) : !hasData ? (
        <div className="text-center py-10">
          <p className="text-gray-500 text-lg">
            {subcategory
              ? `No services found for ${subcategory}${child ? ` - ${child}` : ''} in ${location}`
              : "Please select a service category to view services"}
          </p>
        </div>
      ) : services ? (
        <AllProducts products={services} />
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-500 text-lg">No services available</p>
        </div>
      )}
    </div>
  );
};

export default ServicesContent; 