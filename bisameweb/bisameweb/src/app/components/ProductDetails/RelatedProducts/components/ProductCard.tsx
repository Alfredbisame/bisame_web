"use client";

import Image from "next/image";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { Product } from '../types';
import { getImageUrl } from '../utils/imageUtils';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  priority?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, priority = false }) => {
  const renderStars = (rating: number = 4) => {
    return [...Array(5)].map((_, index) => (
      <span key={index} className={index < rating ? "text-yellow-500" : "text-gray-300"}>
        <FaStar />
      </span>
    ));
  };

  const formatPrice = (price: string) => {
    if (!price || price === 'N/A') return '';
    return `₵${parseInt(price.replace(/[^0-9]/g, '')).toLocaleString()}`;
  };

  return (
    <div
      onClick={() => onClick(product)}
      className="bg-white p-3 rounded-md shadow-sm border border-gray-200 hover:bg-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer"
    >
      <div className="relative">
        {/* Badge for Promoted */}
        {product.promoted === "Yes" && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-10">
            PROMOTED
          </span>
        )}
        
        <div className="aspect-[4/3] w-full relative overflow-hidden mb-2 rounded-md">
          <Image
            src={getImageUrl(product.image[0]?.image_link || '')}
            alt={product.title}
            fill
            className="object-cover"
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/f4.png';
            }}
          />
        </div>
      </div>
      
      <div className="mt-3 sm:mt-4">
        <div className="flex items-center">
          {renderStars()}
          <span className="text-gray-600 ml-2 text-xs sm:text-sm">
            ({product.pageview || 0})
          </span>
        </div>
        
        <p className="text-gray-700 mt-1 sm:mt-2 text-sm sm:text-base truncate">
          {product.title}
        </p>
        <p className="text-gray-500 text-xs line-clamp-2 overflow-hidden text-ellipsis mb-2">
          {product.description}
        </p>
        <div className="mt-3">
          <p className="text-gray-500 text-xs mb-2 flex items-center">
            <FaMapMarkerAlt className="mr-1 text-orange-500" size={12} />
            {product.location}
          </p>
          <p className="text-orange-500 font-bold">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
