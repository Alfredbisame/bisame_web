"use client";
import Image from 'next/image';
import { FaEdit, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { FiInbox } from 'react-icons/fi';
import { Product } from './types';
import { useMyPostData } from './useMyPostData';
import { getImageUrl } from '../ProductDetails/utils/imageUtils';
import { useState } from 'react';

const getDisplayImage = (image: Product['image']): string => {
  if (typeof image === 'string') {
    return image;
  }
  if (Array.isArray(image) && image.length > 0) {
    const firstImage = image[0];
    if (typeof firstImage === 'string') {
      return firstImage;
    }
    return firstImage.image_link;
  }
  return '/f4.png'; // Return a fallback image path
};

const ReviewProducts = () => {
  const { data, loading, error } = useMyPostData();
  const reviewProducts: Product[] = data?.reviewing || [];

  // Use a single state object to track image sources for all products
  const [imgSrcMap, setImgSrcMap] = useState<Record<string, string>>({});

  const handleEdit = (productId: string) => {
    console.log(`Edit product with ID: ${productId}`);
    // Add your edit logic here
  };

  const handleClose = (productId: string) => {
    console.log(`Close product with ID: ${productId}`);
    // Add your close logic here
  };

  const handleImageError = (productId: string) => {
    setImgSrcMap((prev) => ({ ...prev, [productId]: '/f4.png' }));
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 text-sm">Loading your review products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-12 h-12 flex items-center justify-center bg-orange-50 rounded-full mb-4">
          <FaTimes className="text-red-500" size={28} />
        </div>
        <p className="text-red-600 font-semibold mb-2">Failed to load products</p>
        <p className="text-gray-500 text-sm max-w-xs text-center">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!reviewProducts.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-inner">
        <div className="flex items-center justify-center w-28 h-28 rounded-full bg-orange-50 mb-6 shadow-lg">
          <FiInbox className="text-blue-400 opacity-80" size={64} />
        </div>
        <h2 className="text-xl font-bold text-gray-700 mb-2">No Products Under Review</h2>
        <p className="text-gray-500 text-base max-w-md text-center mb-4">You have no products under review at the moment.<br/>New posts will appear here while being reviewed.</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-2 px-6 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
        >
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
      {reviewProducts.map((product) => {
        const imgSrc = imgSrcMap[product.id] || getImageUrl(getDisplayImage(product.image));
        return (
          <div key={product.id} className="border p-2 relative transition-all duration-300 hover:bg-gray-100 hover:shadow-md hover:scale-105 cursor-pointer rounded-md">
            {/* Status badge */}
            <div className="absolute top-2 left-2 z-10">
              <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow">
                Review
              </span>
            </div>
            <Image
              src={imgSrc}
              alt={product.name}
              width={150}
              height={150}
              className="w-full h-40 object-cover mt-2 rounded-md transition-transform duration-300 transform"
              onError={() => handleImageError(product.id)}
            />
            <div className="mt-4">
              <h2 className="text-sm text-gray-700 font-semibold mt-2">
                {product.name}
              </h2>
              <p className="text-gray-500 text-xs line-clamp-2 overflow-hidden text-ellipsis mb-2">
                {product.description}
              </p>
              <p className="text-gray-500 text-xs mb-2 flex items-center">
                <FaMapMarkerAlt className="mr-1 text-orange-500" size={12} />
                {product.location}
              </p>
              <p className="text-orange-500 font-semibold mt-2">
                ₵{product.price}
              </p>
              {/* Edit and Close buttons */}
              <div className="flex justify-between items-center mt-3">
                <button
                  onClick={() => handleEdit(product.id)}
                  className="flex items-center text-blue-600 hover:text-blue-800 text-xs font-medium transition-colors duration-200"
                >
                  <FaEdit className="mr-1" size={12} />
                  Edit
                </button>
                <button
                  onClick={() => handleClose(product.id)}
                  className="flex items-center text-red-600 hover:text-red-800 text-xs font-medium transition-colors duration-200"
                >
                  <FaTimes className="mr-1" size={12} />
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReviewProducts;
