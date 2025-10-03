"use client";

import { useState, useRef, useEffect, Key } from 'react';
import { FaChevronRight } from 'react-icons/fa';
import BuySellSubMenu from './BuySellSubMenu';
import useSWR from 'swr';

// Define types for the API response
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

interface ProcessedCategory {
  name: string;
  id: string;
  hasSubmenu: boolean;
}

type CategoryName = string;

const fetcher = async (url: string) => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  
  return await response.json();
};

const BuySellDropDown = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryName | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Fetch categories using SWR
  const { data: categoriesData, error, isLoading } = useSWR('/api/category/buysell', fetcher);
  
  useEffect(() => {
    setIsVisible(true);
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveCategory(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (categoryName: CategoryName) => {
    setActiveCategory(activeCategory === categoryName ? null : categoryName);
  };
  
  // Show loading state
  if (isLoading) {
    return (
      <div className="flex" ref={dropdownRef}>
        <div className="w-64 p-4 bg-white shadow-lg backdrop-blur-sm rounded-sm">
          <p className="text-gray-500">Loading categories...</p>
        </div>
      </div>
    );
  }
  
  // Show error state
  if (error) {
    return (
      <div className="flex" ref={dropdownRef}>
        <div className="w-64 p-4 bg-white shadow-lg backdrop-blur-sm rounded-sm">
          <p className="text-red-500">Error loading categories</p>
        </div>
      </div>
    );
  }

  // Extract categories from the API response
  const categories: ProcessedCategory[] = categoriesData ? categoriesData.map((category: Category) => ({
    name: category.category,
    id: category.id,
    hasSubmenu: category.sub && category.sub.length > 0
  })) : [];

  return (
    <div 
      className={`
        flex transform transition-all duration-500 ease-in-out
        ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'} relative
      `}
      ref={dropdownRef}
    >
      <div className="w-64 p-4 bg-white shadow-lg backdrop-blur-sm rounded-sm">
        <ul className="space-y-2 text-gray-700">
          {categories.map((category: ProcessedCategory, index: Key | null | undefined) => (
            <li
              key={index}
              className={`
                flex justify-between items-center p-2 rounded-md cursor-pointer
                transform transition-all duration-300 ease-in-out
                hover:bg-orange-50 hover:translate-x-1
                ${activeCategory === category.name ? 'bg-orange-50 translate-x-2' : ''}
              `}
              onClick={() => handleCategoryClick(String(category.name))}
            >
          <span>{category.name}</span>
            {category.hasSubmenu && (
              <FaChevronRight
                className={`
                  text-sm transition-transform duration-300 ease-in-out
                  ${activeCategory === category.name ? 'rotate-90 text-orange-500' : ''}
                `}
              />
            )}
            
            {/* Render submenu directly inside the list item when active */}
            {activeCategory && activeCategory === category.name && (
              <div className="absolute left-full top-0 ml-0">
                <BuySellSubMenu
                  categoryName={activeCategory}
                  categoryData={categoriesData?.find((cat: Category) => cat.category === activeCategory)}
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  </div>
);
};

export default BuySellDropDown;



// "use client";
// import { useState, useRef, useEffect } from 'react';
// import { FaChevronRight } from 'react-icons/fa';
// import BuySellSubMenu from './BuySellSubMenu';
// import { buySellData } from './BuySellData';

// type CategoryName = keyof typeof buySellData;

// const categories: { name: CategoryName, hasSubmenu: boolean }[] = [
//   { name: "Electronics", hasSubmenu: true },
//   { name: "Vehicles", hasSubmenu: true },
//   { name: "Real Estate", hasSubmenu: true },
//   { name: "Fashion", hasSubmenu: true },
//   { name: "Home & Garden", hasSubmenu: true },
//   { name: "Sports & Leisure", hasSubmenu: true },
//   { name: "Business Equipment", hasSubmenu: true },
//   { name: "Jobs", hasSubmenu: true },
//   { name: "Services", hasSubmenu: true },
//   { name: "Pets & Animals", hasSubmenu: true }
// ];

// const BuySellDropDown = () => {
//   const [activeCategory, setActiveCategory] = useState<CategoryName | null>(null);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setActiveCategory(null);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const handleCategoryClick = (categoryName: CategoryName) => {
//     setActiveCategory(activeCategory === categoryName ? null : categoryName);
//   };

//   return (
//     <div className="flex" ref={dropdownRef}>
//       <div className="w-64 p-4 bg-white shadow-lg">
//         <ul className="space-y-2 text-gray-700">
//           {categories.map((category, index) => (
//             <li
//               key={index}
//               className="flex justify-between items-center p-2 rounded-md cursor-pointer
//                          transition-all duration-200 hover:bg-gray-100 hover:text-gray-900
//                          hover:shadow-sm"
//               onClick={() => handleCategoryClick(category.name)}
//             >
//               <span>{category.name}</span>
//               <FaChevronRight
//                 className={`text-sm transition-transform duration-200 ${
//                   activeCategory === category.name ? 'rotate-90' : ''
//                 }`}
//               />
//             </li>
//           ))}
//         </ul>
//       </div>
//       {activeCategory && <BuySellSubMenu categoryName={activeCategory} />}
//     </div>
//   );
// };

// export default BuySellDropDown;
