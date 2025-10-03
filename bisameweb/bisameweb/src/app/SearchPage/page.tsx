'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import useSWR from 'swr';
import AllProducts from '../components/Products/AllProducts ';
import SearchSort from '../components/Products/SearchSort';
// import FilterCategory from '../components/ShopSideBar/FilterCategory';
import FilterPage from '../components/ShopSideBar/FilterPage';
import PopularBrands from '../components/ShopSideBar/PopularBrands';
import PopularTags from '../components/ShopSideBar/PopularTags';
import PriceRange from '../components/ShopSideBar/PriceRange';

// Define interfaces
interface SearchResult {
  id: string;
  title: string;
  description?: string;
  price?: number;
  location?: string;
  image?: string;
  category?: string;
  name?: string; 
  [key: string]: unknown; // Allow for additional properties
}

// API can return either an array directly or an object with nested data
type SearchResponse = SearchResult[] | {
  data?: SearchResult[];
  results?: SearchResult[];
  products?: SearchResult[];
  message?: string;
  error?: string;
  success?: boolean;
};

// SWR fetcher function
const fetcher = async (url: string): Promise<SearchResponse> => {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }
  
  return response.json();
};

// Helper function to extract products from API response
const extractProducts = (data: SearchResponse): SearchResult[] => {
  // If data is already an array, return it directly
  if (Array.isArray(data)) {
    return data;
  }
  
  // If data is an object, try to extract from common property names
  if (data && typeof data === 'object') {
    return data.data || data.results || data.products || [];
  }
  
  return [];
};

// Search Results Component
const SearchResults: React.FC = () => {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [shouldFetch, setShouldFetch] = useState<boolean>(false);
  
  // Extract search parameters
  useEffect(() => {
    const query = searchParams.get('q') || '';
    const loc = searchParams.get('location') || 'Ghana';
    
    setSearchQuery(query);
    setLocation(loc);
    setShouldFetch(!!query.trim());
  }, [searchParams]);

  // Construct the API URL
  const apiUrl = shouldFetch && searchQuery.trim() 
    ? `/api/search?name=${encodeURIComponent(searchQuery.trim())}&location=${encodeURIComponent(location)}`
    : null;

  // Use SWR for data fetching
  const { 
    data, 
    error, 
    isLoading, 
    mutate 
  } = useSWR<SearchResponse>(apiUrl, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    shouldRetryOnError: true,
    errorRetryCount: 3,
    errorRetryInterval: 1000,
    dedupingInterval: 5000,
  });
  
  // Extract products from response
  const products = data ? extractProducts(data) : [];
  const hasSearchQuery = !!searchQuery.trim();
  const hasError = !!error;
  const hasNoResults = hasSearchQuery && !isLoading && !hasError && products.length === 0;

  console.log('Search Debug:', {
    searchQuery,
    location,
    shouldFetch,
    apiUrl,
    isLoading,
    error: error?.message,
    dataType: Array.isArray(data) ? 'array' : typeof data,
    dataLength: Array.isArray(data) ? data.length : 'not array',
    productsCount: products.length,
    firstProduct: products[0] || null,
    rawDataKeys: data && !Array.isArray(data) ? Object.keys(data) : 'data is array'
  });
  
  // Loading component
  if (isLoading && hasSearchQuery) {
    return (
      <main className="min-h-screen">
        <div className="flex gap-4 p-4 px-52">
          <div className="w-1/3">
            {/* <FilterCategory /> */}
            <PriceRange />
            <PopularBrands />
            <PopularTags />
          </div>
          <div className="w-2/3">
            <SearchSort />
            <FilterPage />
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mb-4"></div>
                <p className="text-gray-600">Searching for &quot;{searchQuery}&quot;...</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }
  
  return (
    <main className="min-h-screen">
      <div className="flex gap-4 p-4 px-52">
        <div className="w-1/3">
          {/* <FilterCategory /> */}
          <PriceRange />
          <PopularBrands />
          <PopularTags />
        </div>
        <div className="w-2/3">
          <SearchSort />
          
          {/* Search Results Header */}
          <div className="max-w-5xl mb-4 ml-6 p-2 bg-gray-100 rounded-sm">
            {hasSearchQuery && (
              <div className="mb-2">
                <h1 className="text-xl font-semibold text-gray-800">
                  Search Results for &quot;{searchQuery}&quot;
                </h1>
                <p className="text-sm text-gray-600">
                  Location: {location} • {isLoading ? 'Searching...' : `${products.length} results found`}
                </p>
              </div>
            )}
            
            {hasError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                <p className="font-semibold">Search Error:</p>
                <p>{error.message || 'An error occurred while searching. Please try again.'}</p>
                <button 
                  onClick={() => mutate()}
                  className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  Retry Search
                </button>
              </div>
            )}

            {/* Debug information (remove in production) */}
            {/* {process.env.NODE_ENV === 'development' && data && (
              <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs">
                <p><strong>Debug Info:</strong></p>
                <p>Data Type: {Array.isArray(data) ? `Array with ${data.length} items` : 'Object'}</p>
                <p>Products Extracted: {products.length}</p>
                {!Array.isArray(data) && <p>Object Keys: {Object.keys(data).slice(0, 10).join(', ')}</p>}
                {products[0] && (
                  <p>First Product Keys: {Object.keys(products[0]).join(', ')}</p>
                )}
              </div>
            )} */}
          </div>

          <FilterPage />
          
          {/* Search Results or Empty States */}
          {!hasSearchQuery ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                No search query provided
              </h2>
              <p className="text-gray-500">
                Please use the search bar to find products and services.
              </p>
            </div>
          ) : hasNoResults ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                No results found for &quot;{searchQuery}&quot;
              </h2>
              <p className="text-gray-500 mb-4">
                Try adjusting your search terms or filters to find what you&apos;re looking for.
              </p>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Search suggestions:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Check your spelling</li>
                  <li>Try more general keywords</li>
                  <li>Try different location settings</li>
                  <li>Remove some filters</li>
                </ul>
              </div>
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="my-4 pl-8 text-sm text-orange-500 font-bold">
                Showing {products.length} results
              </div>
              <AllProducts products={products} />
            </>
          ) : null}
        </div>
      </div>
    </main>
  );
};

// Main Page Component with Suspense
const Page: React.FC = () => {
  return (
    <Suspense fallback={
      <main className="min-h-screen">
        <div className="flex gap-4 p-4 px-52">
          <div className="w-1/3">
            {/* <FilterCategory /> */}
            <PriceRange />
            <PopularBrands />
            <PopularTags />
          </div>
          <div className="w-2/3">
            <SearchSort />
            <FilterPage />
            <div className="flex justify-center items-center h-64">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
            </div>
          </div>
        </div>
      </main>
    }>
      <SearchResults />
    </Suspense>
  );
};

export default Page;




// 'use client';


// import AllProducts from '../components/Products/AllProducts ';
// import SearchSort from '../components/Products/SearchSort';
// import FilterCategory from '../components/ShopSideBar/FilterCategory';
// import FilterPage from '../components/ShopSideBar/FilterPage';
// import PopularBrands from '../components/ShopSideBar/PopularBrands';
// import PopularTags from '../components/ShopSideBar/PopularTags';
// import PriceRange from '../components/ShopSideBar/PriceRange';

// const Page = () => {

//   return (
//     <main className="min-h-screen">
//       <div className="flex gap-4 p-4 px-52">
//         <div className="w-1/3">
//           <FilterCategory />
//           <PriceRange />
//           <PopularBrands />
//           <PopularTags />
//         </div>
//         <div className="w-2/3">
//         <SearchSort />
//           <FilterPage />
//           <AllProducts products={[]} />
//         </div>
//       </div>
//     </main>
//   );  
// };

// export default Page;
