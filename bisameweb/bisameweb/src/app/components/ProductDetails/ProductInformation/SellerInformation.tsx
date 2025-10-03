import React from 'react';
import SellerProfile from './SellerProfile';
import ViewAllAds from './ViewAllAds';
import SellerActions from './SellerActions';
import SellerInformationLoading from './SellerInformationLoading';
import SellerInformationError from './SellerInformationError';
import type { Product } from '../hooks/useSellerData';

interface SellerInformationProps {
  product: Product | null;
  isLoading: boolean;
  error: unknown;
  className?: string;
  customMessage?: string;
  onReport?: () => void;
  onViewAllAds?: () => void;
}

const SellerInformation: React.FC<SellerInformationProps> = ({ 
  product, 
  isLoading, 
  error,
  customMessage,
  onReport,
  onViewAllAds
}) => {
  // Handle loading state
  if (isLoading) {
    return <SellerInformationLoading />;
  }

  // Handle error state
  if (error) {
    return <SellerInformationError message="Failed to load seller information." />;
  }
  
  // Handle no product state
  if (!product) {
    return (
      <div className="lg:col-span-1 lg:border-l lg:pl-8 border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">Seller Information</h2>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-gray-500 text-sm">Seller information not available.</p>
        </div>
      </div>
    );
  }
  
  // Default view all ads handler
  const handleViewAllAds = () => {
    if (onViewAllAds) {
      onViewAllAds();
    } else {
      window.location.href = '/seller';
    }
  };

  return (
    <div className="lg:col-span-1 lg:border-l lg:pl-8 border-gray-200">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">Seller Information</h2>
      
      {/* Seller Profile */}
      <SellerProfile product={product} />
      
      {/* View All Ads Button */}
      <ViewAllAds
        onViewAllAds={handleViewAllAds}
      />
      
      {/* Seller Actions */}
      <SellerActions
        customMessage={customMessage}
        onReport={onReport}
      />
    </div>
  );
};

export default SellerInformation;




// import Image from 'next/image';
// import { FaStore, FaCalendarAlt, FaExternalLinkAlt } from 'react-icons/fa';
// import { getImageUrl, formatElapsedTime } from './utils';
// import type { Product } from './types';

// interface SellerInformationProps {
//   product: Product | null;
//   isLoading: boolean;
//   error: any;
// }

// const SellerInformation = ({ product, isLoading, error }: SellerInformationProps) => {
//   const handleViewAllAds = () => {
//     if (product?.userid) {
//       // Store seller ID for navigation
//       localStorage.setItem('selectedSellerId', product.userid);
//       // Navigate to seller's ads page
//       window.location.href = `/seller/${product.userid}`;
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="lg:col-span-1 lg:border-l lg:pl-8 border-gray-200">
//         <h2 className="text-xl font-semibold mb-4 text-gray-900">Seller Information</h2>
//         <div className="animate-pulse">
//           <div className="flex items-center mb-6">
//             <div className="rounded-full bg-gray-200 h-14 w-14 mr-4"></div>
//             <div className="flex-1">
//               <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
//               <div className="h-3 bg-gray-200 rounded w-24"></div>
//             </div>
//           </div>
//           <div className="h-10 bg-gray-200 rounded-lg w-full"></div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="lg:col-span-1 lg:border-l lg:pl-8 border-gray-200">
//         <h2 className="text-xl font-semibold mb-4 text-gray-900">Seller Information</h2>
//         <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//           <p className="text-red-600 text-sm">Failed to load seller information.</p>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="lg:col-span-1 lg:border-l lg:pl-8 border-gray-200">
//         <h2 className="text-xl font-semibold mb-4 text-gray-900">Seller Information</h2>
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
//           <p className="text-gray-500 text-sm">Seller information not available.</p>
//         </div>
//       </div>
//     );
//   }
  
//   return (
//     <div className="lg:col-span-1 lg:border-l lg:pl-8 border-gray-200">
//       <h2 className="text-xl font-semibold mb-4 text-gray-900">Seller Information</h2>
      
//       <div className="bg-gray-50 rounded-lg p-4 mb-6">
//         <div className="flex items-center mb-4">
//           <div className="relative w-16 h-16 mr-4 overflow-hidden rounded-full ring-2 ring-gray-200">
//             <Image
//               src={product.info?.image ? getImageUrl(product.info.image, 100, 100) : "/Avatar.png"}
//               alt="Seller profile picture"
//               fill
//               sizes="64px"
//               style={{ objectFit: 'cover' }}
//               className="rounded-full"
//               onError={(e) => {
//                 const target = e.target as HTMLImageElement;
//                 target.src = "/Avatar.png";
//               }}
//             />
//           </div>
//           <div className="flex-1">
//             <h3 className="text-gray-900 font-semibold text-lg">
//               {product.info?.name || "Unknown Seller"}
//             </h3>
//             <div className="flex items-center text-gray-500 text-sm mt-1">
//               <FaCalendarAlt className="mr-2" />
//               <span>
//                 {product.info?.date ? formatElapsedTime(product.info.date) : "Date not available"}
//               </span>
//             </div>
//           </div>
//         </div>
        
//         {/* Seller Stats */}
//         {/* <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
//           <div className="text-center p-2 bg-white rounded border">
//             <div className="font-semibold text-gray-900">Active</div>
//             <div className="text-gray-500">Status</div>
//           </div>
//           <div className="text-center p-2 bg-white rounded border">
//             <div className="font-semibold text-gray-900">Verified</div>
//             <div className="text-gray-500">Account</div>
//           </div>
//         </div> */}
//       </div>

//       {/* Enhanced View All Ads Button */}
//       <button
//         onClick={handleViewAllAds}
//         className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 group"
//       >
//         <div className="flex items-center justify-center">
//           <FaStore className="mr-2 group-hover:animate-pulse" />
//           <span>VIEW ALL ADS</span>
//           <FaExternalLinkAlt className="ml-2 text-sm opacity-75 group-hover:opacity-100 transition-opacity" />
//         </div>
//       </button>
      
//       {/* Additional seller actions */}
//       <div className="mt-4 space-y-2">
//         <button className="w-full text-blue-600 hover:text-blue-700 font-medium py-2 px-4 border border-blue-200 hover:border-blue-300 rounded-lg transition-colors duration-200 text-sm">
//           Contact Seller
//         </button>
//         <button className="w-full text-gray-600 hover:text-gray-700 font-medium py-2 px-4 border border-orange-300 hover:border-orange-400 rounded-lg transition-colors duration-200 text-sm">
//           Report Seller
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SellerInformation;
