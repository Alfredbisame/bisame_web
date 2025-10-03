'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FaMapMarkerAlt } from 'react-icons/fa';
import EmptyState from './EmptyState';
import { formatPrice, getImageUrl } from './utils';

// Define the Product type inline for clarity
interface Product {
  _id: { $oid: string };
  userid: string;
  title: string;
  description: string;
  price: string;
  location: string;
  image: { image_link: string }[];
  category: string;
  subcategory: string;
  childcategory: string;
  phone: string;
  status: string;
  postdate: string;
  info: {
    name: string;
    image: string;
    upgrade: string;
    date: string;
  };
}

interface SellerAdsGridProps {
  products: Product[];
  isLoading?: boolean;
  className?: string;
}

const SellerAdsGrid: React.FC<SellerAdsGridProps> = ({
  products,
  isLoading = false,
  className = '',
}) => {
  const router = useRouter();

  const handleProductClick = (product: Product) => {
    router.push(`/ProductDetails/${product._id.$oid}`);
  };

  if (isLoading) {
    return (
      <div
        className={`grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-7xl mx-auto ${className}`}
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="border p-2 rounded-md animate-pulse">
            <div className="aspect-square w-full bg-gray-200 mb-2 rounded-md"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return <EmptyState />;
  }

  return (
    <div
      className={`grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-7xl mx-auto ${className}`}
    >
      {products.map((product: Product, index: number) => {
        // Clean up location string
        const cleanLocation = product.location
          .split(',')
          .map((loc) => loc.trim())
          .filter(Boolean)
          .join(', ');

        return (
          <div
            key={product._id.$oid || index}
            onClick={() => handleProductClick(product)}
            className="border p-2 relative transition-all duration-300 hover:bg-gray-100 hover:shadow-md hover:scale-105 cursor-pointer rounded-md"
          >
            {/* Product Image */}
            <div className="aspect-square w-full relative overflow-hidden mb-2 rounded-md">
              <Image
                src={getImageUrl(product.image[0]?.image_link)}
                alt={product.title}
                fill
                className="object-cover"
                priority={index < 4}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/f4.png';
                }}
              />
            </div>

            {/* Product Title */}
            <h2 className="text-sm font-semibold mb-1 line-clamp-1">
              {product.title}
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-xs line-clamp-2 overflow-hidden text-ellipsis mb-2">
              {product.description}
            </p>

            {/* Seller Info */}
            <div className="flex items-center mb-2">
              {product.info?.image && (
                <div className="w-6 h-6 mr-2 relative">
                  <Image
                    src={getImageUrl(product.info.image)}
                    alt={product.info.name}
                    fill
                    className="rounded-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/default-profile.png';
                    }}
                  />
                </div>
              )}
              <p className="text-gray-500 text-xs">
                By: {product.info?.name || 'Anonymous'}
              </p>
            </div>

            {/* Location */}
            <p className="text-gray-500 text-xs mb-2 flex items-center">
              <FaMapMarkerAlt className="mr-1 text-orange-500" size={12} />
              {cleanLocation || 'Location Not Specified'}
            </p>

            {/* Price */}
            <p className="text-orange-500 font-bold">
              {formatPrice(product.price)}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default SellerAdsGrid;