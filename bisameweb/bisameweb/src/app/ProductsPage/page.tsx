'use client';

import AllProducts from '../components/Products/AllProducts ';
import SearchSort from '../components/Products/SearchSort';
// import FilterCategory from '../components/ShopSideBar/FilterCategory';
import FilterPage from '../components/ShopSideBar/FilterPage';
import PopularBrands from '../components/ShopSideBar/PopularBrands';
import PopularTags from '../components/ShopSideBar/PopularTags';
import PriceRange from '../components/ShopSideBar/PriceRange';
import { useFeaturedProductsData } from './useFeaturedProductsData';

interface ProductImage {
  image_link: string;
}

// Remove Product interface and fetcher function

const Page = () => {
  const { data: products, error, isLoading, category, subcategory } = useFeaturedProductsData();

  // Log parameters for debugging
  // useEffect(() => {
  //   console.log('Category:', category);
  //   console.log('Subcategory:', subcategory);
  // }, [category, subcategory]);
  
  return (
    <main className="min-h-screen">
      <div className="flex flex-col md:flex-row gap-4 p-4 px-4 md:px-52">
        <div className="w-full md:w-1/3">
          {/* <FilterCategory /> */}
          <PriceRange />
          <PopularBrands />
          <PopularTags />
        </div>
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
          ) : !products || products.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500 text-lg">
                {category
                  ? subcategory
                    ? `No products found for ${subcategory} in ${category}`
                    : `No products found for ${category}`
                  : "Showing all featured products"}
              </p>
            </div>
          ) : (
            <AllProducts products={products} />
          )}
        </div>
      </div>
    </main>
  );
};

export default Page;
