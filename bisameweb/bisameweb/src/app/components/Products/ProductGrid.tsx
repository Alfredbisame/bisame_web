'use client';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import ProductCard, { Product } from './ProductCard';
import { useEffect, useRef } from 'react';

interface ProductGridProps {
  products: Product[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<{
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}> = ({ currentPage, totalPages, onPageChange }) => {
  const pageRef = useRef<HTMLButtonElement>(null);
  
  useEffect(() => {
    if (pageRef.current) {
      pageRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [currentPage]);

  const renderPageButtons = () => {
    const buttons = [];
    
    if (totalPages <= 5) {
      // Show all pages if total pages is 5 or less
      for (let i = 1; i <= totalPages; i++) {
        const isActive = currentPage === i;
        buttons.push(
          <button
            ref={isActive ? pageRef : null}
            key={i}
            onClick={() => onPageChange(i)}
            className={`w-10 h-10 rounded-full flex-shrink-0 transform transition-all duration-300 ${
              isActive
                ? 'bg-orange-500 text-white scale-110'
                : 'bg-white border text-gray-700 hover:bg-orange-50 scale-100'
            }`}
          >
            {String(i).padStart(2, '0')}
          </button>
        );
      }
    } else {
      // Show first page
      const isFirstActive = currentPage === 1;
      buttons.push(
        <button
          ref={isFirstActive ? pageRef : null}
          key={1}
          onClick={() => onPageChange(1)}
          className={`w-10 h-10 rounded-full flex-shrink-0 transform transition-all duration-300 ${
            isFirstActive
              ? 'bg-orange-500 text-white scale-110'
              : 'bg-white border text-gray-700 hover:bg-orange-50 scale-100'
          }`}
        >
          01
        </button>
      );

      // Show ellipsis if current page is far from start
      if (currentPage > 3) {
        buttons.push(
          <span key="ellipsis-start" className="flex items-center justify-center w-10 h-10 text-gray-500">
            ...
          </span>
        );
      }

      // Show current page and adjacent pages (max 3 buttons)
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);

      // Adjust to always show 3 buttons in the middle (when possible)
      if (currentPage <= 3) {
        startPage = 2;
        endPage = Math.min(4, totalPages - 1);
      } else if (currentPage >= totalPages - 2) {
        startPage = Math.max(totalPages - 3, 2);
        endPage = totalPages - 1;
      }

      for (let i = startPage; i <= endPage; i++) {
        const isActive = currentPage === i;
        buttons.push(
          <button
            ref={isActive ? pageRef : null}
            key={i}
            onClick={() => onPageChange(i)}
            className={`w-10 h-10 rounded-full flex-shrink-0 transform transition-all duration-300 ${
              isActive
                ? 'bg-orange-500 text-white scale-110'
                : 'bg-white border text-gray-700 hover:bg-orange-50 scale-100'
            }`}
          >
            {String(i).padStart(2, '0')}
          </button>
        );
      }

      // Show ellipsis if current page is far from end
      if (currentPage < totalPages - 2) {
        buttons.push(
          <span key="ellipsis-end" className="flex items-center justify-center w-10 h-10 text-gray-500">
            ...
          </span>
        );
      }

      // Show last page
      const isLastActive = currentPage === totalPages;
      buttons.push(
        <button
          ref={isLastActive ? pageRef : null}
          key={totalPages}
          onClick={() => onPageChange(totalPages)}
          className={`w-10 h-10 rounded-full flex-shrink-0 transform transition-all duration-300 ${
            isLastActive
              ? 'bg-orange-500 text-white scale-110'
              : 'bg-white border text-gray-700 hover:bg-orange-50 scale-100'
          }`}
        >
          {String(totalPages).padStart(2, '0')}
        </button>
      );
    }

    return buttons;
  };
  
  return (
    <nav className="flex items-center justify-center space-x-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-3 rounded-full bg-white text-gray-700 hover:bg-orange-50 border border-orange-500 
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white 
                   transition-colors duration-300"
      >
        <FaArrowLeft className="w-3 h-3" />
      </button>
      
      {renderPageButtons()}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-3 rounded-full bg-white text-gray-700 hover:bg-orange-50 border border-orange-500 
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white 
                   transition-colors duration-300"
      >
        <FaArrowRight className="w-3 h-3" />
      </button>
    </nav>
  );
};

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};

export default ProductGrid;



// 'use client';
// import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
// import ProductCard, { Product } from './ProductCard';
// import { useEffect, useRef } from 'react';

// interface ProductGridProps {
//   products: Product[];
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// }

// const Pagination: React.FC<{
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// }> = ({ currentPage, totalPages, onPageChange }) => {
//   const pageRef = useRef<HTMLButtonElement>(null);
  
//   useEffect(() => {
//     if (pageRef.current) {
//       pageRef.current.scrollIntoView({
//         behavior: 'smooth',
//         block: 'nearest',
//         inline: 'center'
//       });
//     }
//   }, [currentPage]);
  
//   return (
//     <nav className="flex items-center justify-center space-x-2 mt-8">
//       <button
//         onClick={() => onPageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="p-3 rounded-full bg-white text-gray-700 hover:bg-orange-50 border border-orange-500 
//                    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white 
//                    transition-colors duration-300"
//       >
//         <FaArrowLeft className="w-3 h-3" />
//       </button>
      
      
//       {[...Array(totalPages)].map((_, i) => {
//           const isActive = currentPage === i + 1;
//           return (
//             <button
//               ref={isActive ? pageRef : null}
//               key={i + 1}
//               onClick={() => onPageChange(i + 1)}
//               className={`w-10 h-10 rounded-full flex-shrink-0 transform transition-all duration-300 ${
//                 isActive
//                   ? 'bg-orange-500 text-white scale-110'
//                   : 'bg-white border text-gray-700 hover:bg-orange-50 scale-100'
//               }`}
//             >
//               {String(i + 1).padStart(2, '0')}
//             </button>
//           )
//         })}

//       <button
//         onClick={() => onPageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="p-3 rounded-full bg-white text-gray-700 hover:bg-orange-50 border border-orange-500 
//                    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white 
//                    transition-colors duration-300"
//       >
//         <FaArrowRight className="w-3 h-3" />
//       </button>
//     </nav>
//   );
// };

// const ProductGrid: React.FC<ProductGridProps> = ({
//   products,
//   currentPage,
//   totalPages,
//   onPageChange,
// }) => {
//   return (
//     <div className="min-h-screen">
//       <div className="container mx-auto p-4">
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {products.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//         <Pagination
//           currentPage={currentPage}
//           totalPages={totalPages}
//           onPageChange={onPageChange}
//         />
//       </div>
//     </div>
//   );
// };

// export default ProductGrid;





// 'use client';
// import Image from 'next/image';
// import { FaArrowLeft, FaArrowRight, FaStar } from 'react-icons/fa';


// interface Product {
//   id: string;
//   name: string;
//   image: string;
//   price: number;
//   rating: number;
//   reviews: number;
//   badge?: {
//     text: string;
//     color: string;
//   };
//   originalPrice?: number;
// }

// interface ProductGridProps {
//   products: Product[];
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// }

// const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
//   return (
//     <div className="bg-white p-2 border rounded-sm hover:shadow-md hover:bg-gray-100 transition-shadow duration-200">
//       {product.badge && (
//         <div className="flex justify-between items-center mb-2">
//           <span className={`${product.badge.color} text-white text-xs font-bold px-3 py-1 rounded-sm`}>
//             {product.badge.text}
//           </span>
//         </div>
//       )}
//       <Image
//         src={product.image}
//         alt={product.name}
//         className="w-full h-32 object-contain mb-2 rounded-md"
//         width={150}
//         height={150}
//         priority={false}
//       />
//       <div className="flex items-center space-x-1 text-sm text-gray-600 mb-1">
//         <div className="flex">
//           {[...Array(5)].map((_, i) => (
//             <FaStar key={i} className="text-yellow-400 w-3 h-3" />
//           ))}
//         </div>
//         <span>({product.reviews})</span>
//       </div>
//       <h3 className="font-bold text-lg mb-1 line-clamp-2">{product.name}</h3>
//       <div className="flex items-center space-x-2">
//         {product.originalPrice && (
//           <span className="text-gray-500 line-through">${product.originalPrice}</span>
//         )}
//         <span className="text-orange-500 font-bold">${product.price}</span>
//       </div>
//     </div>
//   );
// };

// const Pagination: React.FC<{
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// }> = ({ currentPage, totalPages, onPageChange }) => {
//   return (
//     <nav className="flex items-center justify-center space-x-2 mt-8">
//       <button
//         onClick={() => onPageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="p-3 rounded-full bg-white text-gray-700 hover:bg-orange-50 border border-orange-500 disabled:opacity-50"
//       >
//         <FaArrowLeft className="w-3 h-3" />
//       </button>
      
//       {[...Array(totalPages)].map((_, i) => (
//         <button
//           key={i + 1}
//           onClick={() => onPageChange(i + 1)}
//           className={`w-10 h-10 rounded-full ${
//             currentPage === i + 1
//               ? 'bg-orange-500 text-white'
//               : 'bg-white border text-gray-700 hover:bg-orange-50'
//           }`}
//         >
//           {String(i + 1).padStart(2, '0')}
//         </button>
//       ))}

//       <button
//         onClick={() => onPageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="p-3 rounded-full bg-white text-gray-700 hover:bg-orange-50 border border-orange-500 disabled:opacity-50"
//       >
//         <FaArrowRight className="w-3 h-3" />
//       </button>
//     </nav>
//   );
// };

// const ProductGrid: React.FC<ProductGridProps> = ({
//   products,
//   currentPage,
//   totalPages,
//   onPageChange,
// }) => {
//   return (
//     <div className="min-h-screen">
//       <div className="container mx-auto p-4">
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {products.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//         <Pagination
//           currentPage={currentPage}
//           totalPages={totalPages}
//           onPageChange={onPageChange}
//         />
//       </div>
//     </div>
//   );
// };

// export default ProductGrid;
