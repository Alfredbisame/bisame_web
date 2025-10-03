import React from 'react';
import { useRouter } from 'next/navigation';
import { FaStore, FaExternalLinkAlt } from 'react-icons/fa';
import { useSeller } from '@/app/components/Seller/useSeller';

interface ViewAllAdsProps {
  onViewAllAds?: () => void;
  className?: string;
}

const ViewAllAds: React.FC<ViewAllAdsProps> = ({
  onViewAllAds,
  className = '',
}) => {
  const router = useRouter();
  const { data, loading } = useSeller();

  const handleViewAllAds = () => {
    // Do NOT set a new currentsellerid; rely on selectedProductId already in localStorage
    if (onViewAllAds) {
      onViewAllAds();
    } else {
      router.push('/seller');
    }
  };

  return (
    <div className={`mb-4 ${className}`}>
      <button
        onClick={handleViewAllAds}
        className={`
          w-full font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform
          focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 group
          bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white hover:scale-105 hover:shadow-lg
          ${className}
        `}
        disabled={loading}
      >
        <div className="flex items-center justify-center">
          <FaStore className="mr-2 group-hover:animate-pulse" />
          <span>
            VIEW ALL ADS
            {loading ? (
              <div className="ml-2 inline-flex items-center">
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) :
              (typeof data?.active === 'number' ? ` (${data.active})` : '')
            }
          </span>
          <FaExternalLinkAlt className="ml-2 text-sm opacity-75 group-hover:opacity-100 transition-opacity" />
        </div>
      </button>
    </div>
  );
};

export default ViewAllAds;
