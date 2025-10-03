'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  badge?: {
    text: string;
    color: string;
  };
  originalPrice?: number;
  location?: string;
  description?: string;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const router = useRouter();

    const handleProductClick = () => {
    if (product.id) {
      localStorage.setItem('selectedProductId', product.id);
      router.push('/ProductDetails');
    }
  };

  // Function to render stars based on rating
  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, index) => (
      <FaStar
        key={index}
        className={`w-3 h-3 ${index < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  // Function to format image URL like in TrendingProducts
  const getImageUrl = (imageLink: string) => {
    if (!imageLink) return '/f4.png';
    
    // Replace image. with images. as in the original code
    let url = imageLink.replaceAll("image.", "images.");
    
    // Add dimensions in the path format /500/500
    // First check if it already has dimensions
    if (!url.match(/\/\d+\/\d+$/)) {
      // Remove any trailing slash if present
      url = url.replace(/\/$/, '');
      // Append the dimensions
      url = `${url}/500/500`;
    }
    
    return url;
  };

  // Format the image URL
  const imageUrl = product.image.startsWith('http')
    ? getImageUrl(product.image)
    : product.image;

  return (
    <div className="border p-2 relative transition-all duration-300 hover:bg-gray-100 hover:shadow-md hover:scale-105 cursor-pointer rounded-md"
         onClick={handleProductClick}
         >
      <div className="relative">
        {product.badge && (
          <span className={`absolute top-0 left-0 ${product.badge.color} text-white text-xs font-bold px-2 py-1 rounded-md z-10`}>
            {product.badge.text}
          </span>
        )}
        <div className="aspect-square w-full relative overflow-hidden mb-2 rounded-md">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onError={(e) => {
              // Fallback to placeholder on image error
              (e.target as HTMLImageElement).src = '/f4.png';
            }}
          />
        </div>
      </div>
      
      <h2 className="text-sm font-semibold mb-1">{product.name}</h2>
      
      {product.description && (
        <p className="text-gray-500 text-xs line-clamp-2 overflow-hidden text-ellipsis mb-2">
          {product.description}
        </p>
      )}
      
      <div className="flex items-center space-x-1 text-sm text-gray-600 mb-1">
        <div className="flex">
          {renderStars(product.rating)}
        </div>
        <span className="text-xs">({product.reviews})</span>
      </div>
      
      <div className="mt-3">
        {product.location && (
          <p className="text-gray-500 text-xs mb-2 flex items-center">
            <FaMapMarkerAlt className="mr-1 text-orange-500" size={12} />
            {product.location}
          </p>
        )}
        
        <div className="flex items-center space-x-2">
          {product.originalPrice && product.price !== 0 && (
            <span className="text-gray-500 line-through text-xs">
              ₵{product.originalPrice.toLocaleString()}
            </span>
          )}
          <span className="text-orange-500 font-bold">
            {product.price === 0 
              ? 'Contact for Price'
              : typeof product.price === 'number' 
                ? `₵${product.price.toLocaleString()}`
                : `₵${product.price}`
            }
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
export type { Product };
