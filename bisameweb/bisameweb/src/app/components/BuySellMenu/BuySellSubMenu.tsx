"use client";

import Link from 'next/link';
import { buySellData } from './BuySellData';
import { useEffect, useState } from 'react';
import useSWR from 'swr';

interface SubCategory {
  id: string;
  category: string;
  image_link: string;
}

interface Category {
  _id: { $oid: string };
  id: string;
  category: string;
  sub: SubCategory[];
  promotion: string;
}


interface BuySellSubMenuProps {
  categoryName: string;
  categoryData?: Category; // Made it optional with ?
}

const fetcher = async (url: string) => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  
  return await response.json();
};


const BuySellSubMenu: React.FC<BuySellSubMenuProps> = ({ categoryName, categoryData }) => {
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  
  // Only fetch data if categoryData is not provided
  const { data: categoriesData, error, isLoading } = useSWR(
    !categoryData ? '/api/category/buysell' : null,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 300000, // 5 minutes
      errorRetryCount: 2
    }
  );
  
  useEffect(() => {
    setIsVisible(true);
    
    // If categoryData is directly provided, use it
    if (categoryData && categoryData.sub) {
      setSubCategories(categoryData.sub);
      return;
    }
    
    // Otherwise use data from the SWR fetch
    if (categoriesData) {
      const selectedCategory = categoriesData.find(
        (category: Category) => category.category === categoryName
      );
      
      if (selectedCategory && selectedCategory.sub) {
        setSubCategories(selectedCategory.sub);
      } else {
        setSubCategories([]);
      }
    }
  }, [categoriesData, categoryName, categoryData]);

  // Show loading state only if we're fetching and don't have categoryData
  if (isLoading && !categoryData) {
    return (
      <div className="w-64 bg-white shadow-xl border-l ml-2 relative z-50 rounded-sm">
        <div className="p-4">
          <p className="text-gray-500">Loading subcategories...</p>
        </div>
      </div>
    );
  }

  // Show error state only if we're fetching and don't have categoryData
  if (error && !categoryData) {
    return (
      <div className="w-64 bg-white shadow-xl border-l ml-2 relative z-50 rounded-sm">
        <div className="p-4">
          <p className="text-red-500">Error loading subcategories</p>
        </div>
      </div>
    );
  }
  
  // Fallback to static data if no API data is available
  const fallbackItems = buySellData[categoryName as keyof typeof buySellData] || [];
  const hasApiData = subCategories && subCategories.length > 0;

  return (
    <div className={`
      w-64 bg-white shadow-xl border-l ml-4 z-50 rounded-sm
      transform transition-all duration-500 ease-in-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}
    `}>
      <ul className="space-y-2 p-4">
        {/* Add an "All" option at the top */}
        <li>
          <Link
            href={`/BuySellPage?category=${categoryName}`}
            className={`
              block text-gray-700 font-semibold
              rounded py-1 px-2 
              transform transition-all duration-300 ease-in-out
              hover:bg-orange-50 hover:text-gray-900 hover:translate-x-1
            `}
          >
            {categoryName}
          </Link>
        </li>
        
        {hasApiData ? (
          // Use API data if available
          subCategories.map((item, index) => (
            <li key={index}>
              <Link
                href={`/BuySellPage?category=${categoryName}&subcategory=${item.category}`}
                className={`
                  block text-gray-700
                  rounded py-1 px-2
                  transform transition-all duration-300 ease-in-out
                  hover:bg-orange-50 hover:text-gray-900 hover:translate-x-1
                `}
              >
                {item.category}
              </Link>
            </li>
          ))
        ) : (
          // Fall back to static data
          fallbackItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className={`
                  block text-gray-700
                  rounded py-1 px-2
                  transform transition-all duration-300 ease-in-out
                  hover:bg-orange-50 hover:text-gray-900 hover:translate-x-1
                  ${item.name.startsWith('') ? "bg-gray-100 text-gray-800 font-semibold" : ""}
                `}
              >
                {item.name}
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default BuySellSubMenu;



// "use client";
// import Link from 'next/link';
// import { buySellData } from './BuySellData';

// interface BuySellSubMenuProps {
//   categoryName: keyof typeof buySellData;
// }

// const BuySellSubMenu: React.FC<BuySellSubMenuProps> = ({ categoryName }) => {
//   const categoryItems = buySellData[categoryName];

//   return (
//     <div className="w-64 bg-white shadow-xl border-l ml-2 relative z-50">
//       <ul className="space-y-2 p-4">
//         {categoryItems.map((item, index) => (
//           <li key={index}>
//             <Link
//               href={item.href}
//               className={`
//                 block text-gray-700 hover:bg-gray-100 hover:text-gray-900
//                 rounded py-1 px-2 transition-all duration-200
//                 ${item.name.startsWith('All') ? "bg-gray-100 text-gray-800 font-semibold" : ""}
//               `}
//             >
//               {item.name}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default BuySellSubMenu;
