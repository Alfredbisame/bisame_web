"use client";
import { useState, useEffect } from 'react';
import useSWR from 'swr';
import TabNavigation from './ProductInformation/TabNavigation';
import DescriptionTab from './ProductInformation/DescriptionTab';
import LoadingSkeleton from './ProductInformation/LoadingSkeleton';
import ErrorDisplay from './ProductInformation/ErrorDisplay';
import AdditionalInformation from './AdditionalInformation';
import Reviews from './Reviews';
import { fetcher } from './ProductInformation/utils';
import type { TabType, Product } from './ProductInformation/types';

const ProductInformation = () => {
  const [activeTab, setActiveTab] = useState<TabType>('DESCRIPTION');
  const [productId, setProductId] = useState<string | null>(null);

  // Fetch all products
  const {
    data: allProducts,
    error: allProductsError,
    mutate,
  } = useSWR('/api/home', fetcher, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
    dedupingInterval: 3600000, // 1 hour
    refreshInterval: 0,
    refreshWhenHidden: false,
    refreshWhenOffline: false,
    shouldRetryOnError: true,
    errorRetryCount: 3,
  });

  useEffect(() => {
    const storedProductId = localStorage.getItem('selectedProductId');
    if (storedProductId) {
      setProductId(storedProductId);
    }
  }, []);

  const product =
    allProducts?.find((p: Product) => p._id?.$oid === productId) || null;
  const isLoading = !allProducts && !allProductsError;

  const handleRetry = () => {
    mutate();
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (allProductsError) {
    return <ErrorDisplay error={allProductsError} onRetry={handleRetry} />;
  }

  if (!product) {
    return (
      <ErrorDisplay
        error={{ message: 'Product not found' }}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="max-w-8xl mx-auto p-2 px-4 sm:px-6 md:px-12 lg:px-52 mt-8">
      <div className="bg-white shadow-sm rounded-lg p-6 border border-gray-200">
        <TabNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <div className="mt-6">
          {activeTab === 'DESCRIPTION' && (
            <DescriptionTab product={product} isLoading={isLoading} error={allProductsError} />
          )}
          {activeTab === 'ADDITIONAL INFORMATION' && (
            <AdditionalInformation />
          )}
          {activeTab === 'REVIEW' && (
            <Reviews  />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductInformation;




// "use client";

// import { useState, useEffect } from 'react';
// import Image from 'next/image';
// import { FaAward, FaShippingFast, FaUndoAlt, FaHeadset, FaLock } from 'react-icons/fa';
// import AdditionalInformation from './AdditionalInformation';
// import Reviews from './Reviews';
// import useSWR from 'swr';

// type TabType = 'DESCRIPTION' | 'ADDITIONAL INFORMATION' | 'REVIEW';

// interface ProductImage {
//   image_link: string;
// }

// interface Product {
//   _id: {
//     $oid: string;
//   };
//   title: string;
//   image: ProductImage[];
//   price: string;
//   location: string;
//   phone: string;
//   userid: string;
//   category: string;
//   description: string;
//   brand?: string;
//   availability?: string;
//   rating?: number;
//   reviews?: number;
//   info?: {
//     name: string;
//     image: string;
//     upgrade: string;
//     date: string;
//   };
// }

// // Fetcher function for SWR
// const fetcher = async (url: string) => {
//   const response = await fetch(url);
  
//   if (!response.ok) {
//     throw new Error(`HTTP error! Status: ${response.status}`);
//   }
  
//   const data = await response.json();
//   return data;
// };

// // Function to add width and height to image URL in the format /500/500
// const getImageUrl = (imageLink: string, width = 500, height = 500) => {
//   if (!imageLink) return '/placeholder.jpg';
  
//   // Replace image. with images. as in the original code
//   let url = imageLink.replaceAll("image.", "images.");
  
//   // Add dimensions in the path format /width/height
//   // First check if it already has dimensions
//   if (!url.match(/\/\d+\/\d+$/)) {
//     // Remove any trailing slash if present
//     url = url.replace(/\/$/, '');
//     // Append the dimensions
//     url = `${url}/${width}/${height}`;
//   }
  
//   return url;
// };

// const ProductInformation = () => {
//   const [activeTab, setActiveTab] = useState<TabType>('DESCRIPTION');
//   const [productId, setProductId] = useState<string | null>(null);

//   const formatElapsedTime = (dateString: string) => {
//     if (!dateString) return 'Unknown date';
    
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
//     if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
//     if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
//     if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
//     if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`;
//     if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`;
//     return `${Math.floor(diffInSeconds / 31536000)} years ago`;
//   };
  
//   // Fetch all products using the same endpoint as ProductDetail
//   const { data: allProducts, error: allProductsError } = useSWR('/api/home', fetcher, {
//     revalidateOnFocus: false,
//     revalidateIfStale: false,
//     dedupingInterval: 3600000, // 1 hour
//     refreshInterval: 0, 
//     refreshWhenHidden: false,
//     refreshWhenOffline: false, 
//     shouldRetryOnError: true,
//     errorRetryCount: 3
//   });

//   useEffect(() => {
//     // Get product ID from localStorage when component mounts
//     const storedProductId = localStorage.getItem('selectedProductId');
//     if (storedProductId) {
//       setProductId(storedProductId);
//     }
//   }, []);

//   // Find the specific product from the fetched data
//   const product = allProducts?.find((p: Product) => p._id?.$oid === productId) || null;
//   const isLoading = !allProducts && !allProductsError;
  
//   const features = [
//     { icon: <FaAward />, text: 'Free 1 Year Warranty' },
//     { icon: <FaShippingFast />, text: 'Free Shipping & Fasted Delivery' },
//     { icon: <FaUndoAlt />, text: '100% Money-back guarantee' },
//     { icon: <FaHeadset />, text: '24/7 Customer support' },
//     { icon: <FaLock />, text: 'Secure payment method' }
//   ];
  
//   return (
//     <div className="max-w-8xl mx-auto p-2 px-52 mt-8">
//       <div className="bg-white shadow-sm rounded-sm p-4 border border-gray-200">
//         <div className="border-b border-gray-200 mb-4">
//           <ul className="flex space-x-8 items-center justify-center">
//             {['DESCRIPTION', 'ADDITIONAL INFORMATION', 'REVIEW'].map((tab) => (
//               <li
//                 key={tab}
//                 onClick={() => setActiveTab(tab as TabType)}
//                 className={`pb-2 cursor-pointer transition-colors duration-200 ${
//                   activeTab === tab
//                     ? 'border-b-2 border-orange-500 text-gray-900'
//                     : 'text-gray-500 hover:text-gray-700'
//                 }`}
//               >
//                 {tab}
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {activeTab === 'DESCRIPTION' && (
//             <>
//               <div className="md:col-span-1">
//                 <h2 className="text-xl font-semibold mb-4">Description</h2>
//                 {isLoading ? (
//                   <div className="animate-pulse">
//                     <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
//                     <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
//                     <div className="h-4 bg-gray-200 rounded w-5/6 mb-3"></div>
//                     <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
//                     <div className="h-4 bg-gray-200 rounded w-2/3"></div>
//                   </div>
//                 ) : allProductsError ? (
//                   <p className="text-red-500">Failed to load product description.</p>
//                 ) : !product ? (
//                   <p className="text-gray-500">Product not found.</p>
//                 ) : (
//                   <>
//                     <p className="text-gray-700 mb-4">
//                       {product.description || "The most powerful MacBook Pro ever is here. With the blazing-fast M1 Pro or M1 Max chip — the first Apple silicon designed for pros — you get groundbreaking performance and amazing battery life. Add to that a stunning Liquid Retina XDR display, the best camera and audio ever in a Mac notebook, and all the ports you need. The first notebook of its kind, this MacBook Pro is a beast."}
//                     </p>
//                     {!product.description && (
//                       <p className="text-gray-700">
//                         Even the most ambitious projects are easily handled with up to 10 CPU cores, up to 16 GPU cores, a 16-core Neural Engine, and dedicated encode and decode media engines that support H.264, HEVC, and ProRes codecs.
//                       </p>
//                     )}
//                   </>
//                 )}
//               </div>
//               <div className="md:col-span-1 md:border-l md:pl-6 border-gray-200">
//                 <h2 className="text-xl font-semibold mb-4">Features</h2>
//                 <ul className="space-y-2 text-gray-700">
//                   {features.map((feature, index) => (
//                     <li key={index} className="flex items-center">
//                       <span className="text-orange-500 mr-2">{feature.icon}</span>
//                       {feature.text}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//               <div className="md:col-span-1 md:border-l md:pl-6 border-gray-200">
//               <h2 className="text-xl font-semibold mb-4">Seller Information</h2>
//               {isLoading ? (
//                 <div className="animate-pulse">
//                   <div className="flex items-center mb-4">
//                     <div className="rounded-full bg-gray-200 h-12 w-12 mr-4"></div>
//                     <div>
//                       <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
//                       <div className="h-3 bg-gray-200 rounded w-32"></div>
//                     </div>
//                   </div>
//                   <div className="h-8 bg-gray-200 rounded w-28"></div>
//                 </div>
//               ) : allProductsError ? (
//                 <p className="text-red-500">Failed to load seller information.</p>
//               ) : !product ? (
//                 <p className="text-gray-500">Seller information not available.</p>
//               ) : (
//                 <>
//                   <div className="flex items-center mb-6">
//                   <div className="relative w-14 h-14 mr-6 overflow-hidden rounded-full">
//                     <Image
//                       src={product.info?.image ? getImageUrl(product.info.image, 100, 100) : "/Avatar.png"}
//                       alt="Seller profile picture"
//                       fill
//                       sizes="50px"
//                       style={{ objectFit: 'cover' }}
//                       className="rounded-full"
//                       onError={(e) => {
//                         // Fallback to default avatar if image fails to load
//                         const target = e.target as HTMLImageElement;
//                         target.src = "/Avatar.png";
//                       }}
//                     />
//                   </div>
//                     <div>
//                       <p className="text-gray-900 font-semibold">{product.info?.name || "Unknown Seller"}</p>
//                       <p className="text-gray-500">
//                         {product.info?.date ? formatElapsedTime(product.info.date) : "Date not available"}
//                       </p>
//                     </div>
//                   </div>
//                   <button className="bg-orange-500 text-white px-4 py-2 rounded-sm hover:bg-orange-600 transition-colors">
//                     VIEW ALL ADS
//                   </button>
//                 </>
//               )}
//             </div>
//             </>
//           )}
          
//           {activeTab === 'ADDITIONAL INFORMATION' && <AdditionalInformation />}
//           {activeTab === 'REVIEW' && <Reviews />}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductInformation;




// "use client";
// import { useState } from 'react';
// import Image from 'next/image';
// import { FaAward, FaShippingFast, FaUndoAlt, FaHeadset, FaLock } from 'react-icons/fa';
// import AdditionalInformation from './AdditionalInformation';
// import Reviews from './Reviews';

// type TabType = 'DESCRIPTION' | 'ADDITIONAL INFORMATION' | 'REVIEW';

// const ProductInformation = () => {
//   const [activeTab, setActiveTab] = useState<TabType>('DESCRIPTION');

//   const features = [
//     { icon: <FaAward />, text: 'Free 1 Year Warranty' },
//     { icon: <FaShippingFast />, text: 'Free Shipping & Fasted Delivery' },
//     { icon: <FaUndoAlt />, text: '100% Money-back guarantee' },
//     { icon: <FaHeadset />, text: '24/7 Customer support' },
//     { icon: <FaLock />, text: 'Secure payment method' }
//   ];
  
//   return (
//     <div className="max-w-8xl mx-auto p-2 px-52 mt-8">
//       <div className="bg-white shadow-sm rounded-sm p-4 border border-gray-200">
//         <div className="border-b border-gray-200 mb-4">
//           <ul className="flex space-x-8 items-center justify-center">
//             {['DESCRIPTION', 'ADDITIONAL INFORMATION', 'REVIEW'].map((tab) => (
//               <li
//                 key={tab}
//                 onClick={() => setActiveTab(tab as TabType)}
//                 className={`pb-2 cursor-pointer transition-colors duration-200 ${
//                   activeTab === tab
//                     ? 'border-b-2 border-orange-500 text-gray-900'
//                     : 'text-gray-500 hover:text-gray-700'
//                 }`}
//               >
//                 {tab}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {activeTab === 'DESCRIPTION' && (
//             <>
//               <div className="md:col-span-1">
//                 <h2 className="text-xl font-semibold mb-4">Description</h2>
//                 <p className="text-gray-700 mb-4">
//                   The most powerful MacBook Pro ever is here. With the blazing-fast M1 Pro or M1 Max chip — the first Apple silicon designed for pros — you get groundbreaking performance and amazing battery life. Add to that a stunning Liquid Retina XDR display, the best camera and audio ever in a Mac notebook, and all the ports you need. The first notebook of its kind, this MacBook Pro is a beast.
//                 </p>
//                 <p className="text-gray-700">
//                   Even the most ambitious projects are easily handled with up to 10 CPU cores, up to 16 GPU cores, a 16-core Neural Engine, and dedicated encode and decode media engines that support H.264, HEVC, and ProRes codecs.
//                 </p>
//               </div>

//               <div className="md:col-span-1">
//                 <h2 className="text-xl font-semibold mb-4">Features</h2>
//                 <ul className="space-y-2 text-gray-700">
//                   {features.map((feature, index) => (
//                     <li key={index} className="flex items-center">
//                       <span className="text-orange-500 mr-2">{feature.icon}</span>
//                       {feature.text}
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="md:col-span-1 md:border-l md:pl-6 border-gray-200">
//                 <h2 className="text-xl font-semibold mb-4">Seller Information</h2>
//                 <div className="flex items-center mb-4">
//                   <Image
//                     src="/Avatar.png"
//                     alt="Seller profile picture"
//                     width={50}
//                     height={50}
//                     className="rounded-full mr-4"
//                   />
//                   <div>
//                     <p className="text-gray-900 font-semibold">Bisame Digital Ltd.</p>
//                     <p className="text-gray-500">Date registered: 17th February, 2025</p>
//                   </div>
//                 </div>
//                 <button className="bg-orange-500 text-white px-4 py-2 rounded-sm hover:bg-orange-600 transition-colors">
//                   VIEW ALL ADS
//                 </button>
//               </div>
//             </>
//           )}
          
//           {activeTab === 'ADDITIONAL INFORMATION' && ( <AdditionalInformation />
//           )}

//           {activeTab === 'REVIEW' && ( <Reviews />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductInformation;
