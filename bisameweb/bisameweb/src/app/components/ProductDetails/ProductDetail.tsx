"use client";

import { FC } from 'react';
import ProductActionButtons from './ProductActionButtons';
import ProductImageGallery from './ProductImageGallery';
import ProductInfo from './ProductInfo';
import LoadingSkeleton from './LoadingSkeleton';
import ErrorDisplay from './ErrorDisplay';
import { useProductData } from './hooks/useProductData';
import ViewsAndFollow from './ViewsAndFollow';

interface ProductImage {
  image_link: string;
}

interface Review {
  id: string;
  pageid: string;
  pageuserid: string;
  replyname: string;
  profile: string;
  comment: string;
  rating: number;
  reply: string;
  postdate: string;
}

interface Product {
  _id: {
    $oid: string;
  };
  title: string;
  image: ProductImage[];
  price: string;
  location: string;
  phone: string;
  userid: string;
  category: string;
  description: string;
  brand?: string;
  availability?: string;
  rating?: number;
  reviews?: number | Review[];
}

const ProductDetail: FC = () => {
  const {
    product,
    isLoading,
    hasError,
    allProductsError,
    featuredProductsError
  } = useProductData();
  
  // Event handlers
  const handleChatClick = () => {
    console.log('Opening chat for product:', product?.title);
    // Chat implementation
  };


  const handleTradeAssuranceClick = () => {
    console.log('Opening Trade Assurance');
    // Trade assurance implementation
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }
  
  if (hasError) {
    return (
      <ErrorDisplay 
        error={allProductsError || featuredProductsError}
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <div className="max-w-8xl mx-auto p-4 sm:px-6 md:px-48 px-52 lg:px-52">
      <div className="flex flex-col lg:flex-row">
        {/* Product Image Section */}
        <ProductImageGallery product={product} />
        
        {/* Product Details Section */}
        <div className="flex-1 mt-8 lg:mt-0 lg:ml-8">
          <ViewsAndFollow views={product?.views ?? 1001} userId={product?.userid} />
          <ProductInfo product={product} />
          <ProductActionButtons 
            onChatClick={handleChatClick}
            onTradeAssuranceClick={handleTradeAssuranceClick}
            phoneNumber={product?.phone}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
export type { Product, ProductImage, Review };




// "use client";

// import Image from 'next/image';
// import { FC, useEffect, useState } from 'react';
// import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
// import useSWR from 'swr';
// import { motion, AnimatePresence } from 'framer-motion';
// import ProductActionButtons from './ProductActionButtons';


// interface ProductImage {
//   image_link: string;
// }

// interface Review {
//   id: string;
//   pageid: string;
//   pageuserid: string;
//   replyname: string;
//   profile: string;
//   comment: string;
//   rating: number;
//   reply: string;
//   postdate: string;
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
//   reviews?: number | Review[];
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

// const ProductDetail: FC = () => {
//   const [productId, setProductId] = useState<string | null>(null);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [thumbnailStartIndex, setThumbnailStartIndex] = useState(0);
//   const [isFeatured, setIsFeatured] = useState<boolean>(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);

// // Prevent scrolling when image is fullscreen
// useEffect(() => {
//   if (isFullscreen) {
//     document.body.style.overflow = 'hidden';
//   } else {
//     document.body.style.overflow = '';
//   }

//   return () => {
//     document.body.style.overflow = '';
//   };
// }, [isFullscreen]);
  
  
//   // Fetch all regular products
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
  
//   // Fetch all featured products
//   const { data: featuredProducts, error: featuredProductsError } = useSWR('/api/featured', fetcher, {
//     revalidateOnFocus: false,
//     revalidateIfStale: false,
//     dedupingInterval: 60000, // 1 minute
//   });

//   useEffect(() => {
//     // Get product ID and source from localStorage when component mounts
//     const storedProductId = localStorage.getItem('selectedProductId');
//     const storedIsFeatured = localStorage.getItem('isProductFeatured') === 'true';
    
//     if (storedProductId) {
//       setProductId(storedProductId);
//       setIsFeatured(storedIsFeatured);
//     }
//   }, []);
  
//   // Find the specific product from the fetched data based on source
//   let product = null;
//   if (isFeatured) {
//     product = featuredProducts?.find((p: Product) => p._id?.$oid === productId) || null;
//   } else {
//     product = allProducts?.find((p: Product) => p._id?.$oid === productId) || null;
//   }
  
//   // If product not found in the primary source, try the other source
//   if (!product && isFeatured && allProducts) {
//     product = allProducts.find((p: Product) => p._id?.$oid === productId) || null;
//     if (product) setIsFeatured(false);
//   } else if (!product && !isFeatured && featuredProducts) {
//     product = featuredProducts.find((p: Product) => p._id?.$oid === productId) || null;
//     if (product) setIsFeatured(true);
//   }
  
//   const isLoading = (!allProducts && !allProductsError) || (!featuredProducts && !featuredProductsError);
  
//   const handlePrevImage = () => {
//     if (currentImageIndex > 0) {
//       setCurrentImageIndex(currentImageIndex - 1);
//     } else if (product?.image?.length) {
//       setCurrentImageIndex(product.image.length - 1);
//     }
//   };

//   const handleNextImage = () => {
//     if (product?.image?.length && currentImageIndex < product.image.length - 1) {
//       setCurrentImageIndex(currentImageIndex + 1);
//     } else {
//       setCurrentImageIndex(0);
//     }
//   };
  
//   // const handlePrevThumbnails = () => {
//   //   if (thumbnailStartIndex > 0) {
//   //     setThumbnailStartIndex(thumbnailStartIndex - 1);
//   //   }
//   // };
  
//   // const handleNextThumbnails = () => {
//   //   if (product?.image?.length && thumbnailStartIndex < product.image.length - 6) {
//   //     setThumbnailStartIndex(thumbnailStartIndex + 1);
//   //   }
//   // };
  
//   const handleChatClick = () => {
//   console.log('Opening chat for product:', product?.title);
//   // Chat implementation
// };

// const handleCallClick = () => {
//   console.log('Showing phone number:', product?.phone);
//   // Phone number implementation
// };

// const handleTradeAssuranceClick = () => {
//   console.log('Opening Trade Assurance');
//   // Trade assurance implementation
// };

//   if (isLoading) {
//     return (
//       <div className="max-w-8xl mx-auto p-4 px-52">
//         <div className="flex flex-col lg:flex-row">
//           <div className="flex-1 animate-pulse bg-gray-200 h-96 rounded"></div>
//           <div className="flex-1 mt-8 lg:mt-0 lg:ml-8">
//             <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
//             <div className="h-10 bg-gray-200 rounded w-full mb-6"></div>
//             <div className="space-y-3">
//               {[...Array(4)].map((_, i) => (
//                 <div key={i} className="h-5 bg-gray-200 rounded w-2/3"></div>
//               ))}
//             </div>
//             <div className="h-8 bg-gray-200 rounded w-1/4 my-6"></div>
//             <div className="flex space-x-4">
//               {[...Array(3)].map((_, i) => (
//                 <div key={i} className="h-10 bg-gray-200 rounded flex-1"></div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }
  
//   const hasError = (allProductsError && featuredProductsError) || !product;
  
//   if (hasError) {
//     return (
//       <div className="max-w-8xl mx-auto p-4 px-52">
//         <div className="text-red-500 text-center py-8">
//           <p>{(allProductsError || featuredProductsError) ? 'Failed to load product details. Please try again later.' : 'Product not found'}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }
  
//   // Format price to remove non-numeric characters and add commas
//   const formattedPrice = product.price && product.price !== 'N/A'
//     ? `₵${parseInt(product.price.replace(/[^0-9]/g, '')).toLocaleString()}`
//     : '';
  
//   // Get current main image with dimensions
//   const mainImageUrl = product.image[currentImageIndex]?.image_link 
//     ? getImageUrl(product.image[currentImageIndex].image_link, 800, 800) 
//     : '/f4.png';
  
//   // Get visible thumbnails (up to 6)
//   // If there's only one image, we'll still use it as a thumbnail
//   const visibleThumbnails = product.image.length > 0
//     ? product.image.slice(thumbnailStartIndex, thumbnailStartIndex + 6)
//     : [{ image_link: mainImageUrl }];
    
//   // Handle reviews count - check if it's an array or a number
//   const reviewsCount = typeof product.reviews === 'number'
//     ? product.reviews
//     : Array.isArray(product.reviews)
//       ? product.reviews.length
//       : 0;


//   return (
//     <div className="max-w-8xl mx-auto p-4 sm:px-6 md:px-48 px-52 lg:px-52">
//       {/* {isFeatured && (
//         <div className="mb-4 bg-orange-100 text-orange-800 px-4 py-2 rounded-md">
//           <span className="font-semibold">Featured Product</span>
//         </div>
//       )} */}
//       <div className="flex flex-col lg:flex-row">
//         {/* Product Image Section */}
//         <div className="flex-1 flex flex-col items-center">
//           <motion.div
//             className="relative w-full max-w-lg border rounded-sm overflow-hidden cursor-zoom-in"
//             onClick={() => setIsFullscreen(true)}
//                   whileHover={{ scale: 1.02 }}
//                 transition={{ type: 'spring', stiffness: 300 }}

//           >
//             <div className="aspect-w-12 aspect-h-4 relative" style={{ height: '400px' }}>
//               <Image
//                 src={mainImageUrl}
//                 alt={product.title}
//                 fill
//                 className="object-cover rounded-sm"
//                 onError={(e) => {
//                   (e.target as HTMLImageElement).src = '/f4.png';
//                 }}
//               />
//             </div>
//           </motion.div>
                    
//           <AnimatePresence>
//             {isFullscreen && (
//               <motion.div
//                 className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 onClick={() => setIsFullscreen(false)}
//               >
//                 {/* Close button */}
//                 <button
//                   onClick={() => setIsFullscreen(false)}
//                   className="absolute top-4 right-4 text-white bg-black/60 hover:bg-black/80 rounded-full p-2 z-50"
//                 >
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-6 w-6"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </button>
                
//                 {/* Fullscreen image container with nav arrows */}
//                 <motion.div
//                   className="relative flex items-center justify-center w-full h-full"
//                   onClick={(e) => e.stopPropagation()} // prevent backdrop click from closing
//                 >
//                   {/* Prev arrow */}
//                   <button
//                     onClick={handlePrevImage}
//                     className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors z-50"
//                     aria-label="Previous image"
//                   >
//                     <FaArrowLeft size={24} />
//                   </button>
                  
//                   {/* The zoomed image itself */}
//                   <motion.img
//                     src={mainImageUrl}
//                     alt="Zoomed Product"
//                     initial={{ scale: 0.9 }}
//                     animate={{ scale: 1 }}
//                     exit={{ scale: 0.9 }}
//                     transition={{ duration: 0.3 }}
//                     className="max-w-full max-h-full object-contain cursor-zoom-out rounded"
//                   />

//                   {/* Next arrow */}
//                   <button
//                     onClick={handleNextImage}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors z-50"
//                     aria-label="Next image"
//                   >
//                     <FaArrowRight size={24} />
//                   </button>
//                 </motion.div>
//               </motion.div>
//             )}
//           </AnimatePresence>
          
//           {/* Always show the thumbnail container, even with one image */}
//           <div className="relative flex mt-6 p-2 border rounded-sm w-full max-w-lg">
//             <button
//               className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 p-2 border border-orange-400
//                         rounded-full bg-orange-500 text-white z-10
//                         hover:bg-orange-600 hover:scale-110
//                         active:bg-orange-700 active:scale-95
//                         transition-all duration-200 shadow-md hover:shadow-lg
//                         focus:outline-none focus:ring-2 focus:ring-orange-300"
//               onClick={handlePrevImage}
//               aria-label="Previous image"
//               disabled={product.image.length <= 1}
//               style={{ opacity: product.image.length <= 1 ? 0.5 : 1 }}
//             >
//               <FaArrowLeft />
//             </button>
            
//             <div className="flex justify-between space-x-2 mx-auto">
//               {visibleThumbnails.map((img: ProductImage, index: number) => (
//                 <div
//                   key={index}
//                   className={`w-16 h-16 border rounded-sm cursor-pointer transition-all overflow-hidden
//                     ${index + thumbnailStartIndex === currentImageIndex || product.image.length === 1
//                       ? 'border-orange-500 ring-1 ring-orange-500'
//                       : 'border-gray-300 hover:border-orange-500'}`}
//                   onClick={() => setCurrentImageIndex(index + thumbnailStartIndex)}
//                 >
//                   <Image
//                     src={img.image_link ? getImageUrl(img.image_link, 100, 100) : '/f4.png'}
//                     alt={`Thumbnail ${index + 1}`}
//                     width={100}
//                     height={100}
//                     className="w-full h-full object-cover"
//                     onError={(e) => {
//                       (e.target as HTMLImageElement).src = '/f4.png';
//                     }}
//                   />
//                 </div>
//               ))}
//             </div>
            
//             <button
//               className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 p-2 border border-orange-400
//                        rounded-full bg-orange-500 text-white z-10
//                        hover:bg-orange-600 hover:scale-110
//                        active:bg-orange-700 active:scale-95
//                        transition-all duration-200 shadow-md hover:shadow-lg
//                        focus:outline-none focus:ring-2 focus:ring-orange-300"
//               onClick={handleNextImage}
//               aria-label="Next image"
//               disabled={product.image.length <= 1}
//               style={{ opacity: product.image.length <= 1 ? 0.5 : 1 }}
//             >
//               <FaArrowRight />
//             </button>
//           </div>
//         </div>
        
//         {/* Product Details Section */}
//         <div className="flex-1 mt-8 lg:mt-0 lg:ml-8">
//           <div className="text-xl font-semibold">
//             <span className="text-orange-500">{product.rating || '4.8'} Star Rating</span>
//             <span className="ml-2">({reviewsCount} User feedback)</span>
//           </div>
          
//           <h1 className="text-2xl font-bold mt-2">
//             {product.title}
//           </h1>
          
//           <div className="mt-6 space-y-3">
//             {[
//               { label: 'Brand', value: product.brand || 'Not specified' },
//               { label: 'Availability', value: product.availability || 'Available', isGreen: true },
//               { label: 'Category', value: product.category || 'Not specified' },
//               { label: 'Location', value: product.location || 'Not specified' }
//             ].map((item, index) => (
//               <p key={index} className="flex items-center">
//                 <span className="font-bold min-w-[100px]">{item.label}:</span>
//                 <span className={item.isGreen ? 'text-green-500' : ''}>
//                   {item.value}
//                 </span>
//               </p>
//             ))}
//           </div>
          
//           <div className="text-3xl font-bold text-orange-500 mt-6">{formattedPrice}</div>
//           <ProductActionButtons 
//             onChatClick={handleChatClick}
//             onTradeAssuranceClick={handleTradeAssuranceClick}
//             phoneNumber={product?.phone}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;
