import React from 'react';
import Image from 'next/image';
import { FaCalendarAlt } from 'react-icons/fa';
import { getImageUrl, formatElapsedTime } from './utils';

interface SellerInfo {
  name?: string;
  image?: string;
  date?: string;
}

interface SellerProfileProps {
  product?: {
    info?: SellerInfo;
  };
  // Alternative props for direct seller data
  sellerName?: string;
  sellerImage?: string;
  memberSince?: string;
  className?: string;
}

const SellerProfile: React.FC<SellerProfileProps> = ({ 
  product, 
  sellerName, 
  sellerImage, 
  memberSince, 
  className = '' 
}) => {
  // Use direct props if provided, otherwise fall back to product.info
  const name = sellerName || product?.info?.name || "Unknown Seller";
  const image = sellerImage || product?.info?.image;
  const date = memberSince || product?.info?.date;

  return (
    <div className={`p-4 mb-6 ${className}`}>
      <div className="flex items-center mb-4">
        <div className="relative w-16 h-16 mr-4 overflow-hidden rounded-full ring-2 ring-gray-200">
          <Image
            src={image ? getImageUrl(image, 100, 100) : "/Avatar.png"}
            alt="Seller profile picture"
            fill
            sizes="64px"
            style={{ objectFit: 'cover' }}
            className="rounded-full"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/Avatar.png";
            }}
          />
        </div>
        <div className="flex-1">
          <h3 className="text-gray-900 font-semibold text-lg">
            {name}
          </h3>
          <div className="flex items-center text-gray-500 text-sm mt-1">
            <FaCalendarAlt className="mr-2" />
            <span>
              {date ? formatElapsedTime(date) : "Date not available"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerProfile;
