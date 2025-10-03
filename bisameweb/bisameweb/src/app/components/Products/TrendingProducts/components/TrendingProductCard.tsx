import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { getImageUrl } from "../../../ProductDetails/utils/imageUtils";
import { ProductCardProps } from "../types";

const TrendingProductCard = ({ product, index, onClick }: ProductCardProps) => {
  const formatPrice = (price: string) => {
    if (!price || price === 'N/A') return 'Contact for Price';
    
    const numericPrice = parseInt(price.replace(/[^0-9]/g, ''));
    return numericPrice === 0 
      ? 'Contact for Price'
      : `₵${numericPrice.toLocaleString()}`;
  };
  
  return (
    <div  
      onClick={() => onClick(product)}
      className="border p-2 relative transition-all duration-300 hover:bg-gray-100 hover:shadow-md hover:scale-105 cursor-pointer rounded-md"
    >
      <div className="aspect-square w-full relative overflow-hidden mb-2 rounded-md">
        <Image
          src={getImageUrl(product.image[0]?.image_link)}
          alt={product.title}
          fill
          className="object-cover"
          priority={index < 4}
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={(e) => {
            // Fallback to placeholder on image error
            (e.target as HTMLImageElement).src = '/f4.png';
          }}
        />
      </div>
      <h2 className="text-sm font-semibold mb-1">{product.title}</h2>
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
  );
};

export default TrendingProductCard; 