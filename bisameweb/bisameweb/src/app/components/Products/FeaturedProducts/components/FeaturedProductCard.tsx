import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { getImageUrl } from "../../../ProductDetails/utils/imageUtils";
import { FeaturedProductCardProps } from "../types";
import StarRating from "./StarRating";

const FeaturedProductCard = ({ product, index, onClick }: FeaturedProductCardProps) => {
  const formatPrice = (price: string) => {
    if (!price || price === 'N/A') return 'Contact for Price';
    
    const numericPrice = parseInt(price.replace(/[^0-9]/g, ''));
    return numericPrice === 0 
      ? 'Contact for Price'
      : `₵${numericPrice.toLocaleString()}`;
  };

  const truncateText = (text: string, maxLength: number) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  return (
    <div
      onClick={() => onClick(product)}
      className="border p-2 relative transition-all duration-300 hover:bg-gray-100 hover:shadow-md hover:scale-105 cursor-pointer h-full flex flex-col rounded-md"
    >
      {product.promoted && (
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-blue-500 text-white text-xs font-semibold px-1.5 sm:px-2 sm:py-1 rounded text-[10px] sm:text-xs py-1">
            PROMOTED
          </span>
        </div>
      )}
      
      <div className="aspect-square w-full relative overflow-hidden mb-2 rounded-md">
        <Image
          src={product.image && product.image.length > 0 
            ? getImageUrl(product.image[0].image_link) 
            : '/f4.png'}
          alt={product.title}
          fill
          className="object-cover"
          priority={index < 4}
          onError={(e) => {
            // Fallback to placeholder on image error
            (e.target as HTMLImageElement).src = '/f4.png';
          }}
        />
      </div>
      
      <StarRating rating={4} />
      
      <h2 className="text-xs sm:text-sm font-semibold mb-1">
        {truncateText(product.title, 40)}
      </h2>
      
      <p className="text-gray-500 text-xs line-clamp-2 overflow-hidden text-ellipsis mb-2">
        {truncateText(product.description, 80)}
      </p>
      
      <div className="mt-auto">
        <p className="text-gray-500 text-xs mb-2 flex items-center">
          <FaMapMarkerAlt className="mr-1 text-orange-500" size={12} />
          {product.location}
        </p>
        <p className="text-orange-500 font-bold">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
};

export default FeaturedProductCard; 