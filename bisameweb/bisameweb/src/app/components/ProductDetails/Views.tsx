import React, { useEffect, useState } from 'react';
import { FaEye } from 'react-icons/fa';
import { useSeller } from '@/app/components/Seller/useSeller';

interface ViewsProps {
  className?: string;
}

function getAdId(ad: any): string | undefined {
  if (typeof ad._id === 'object' && ad._id !== null && '$oid' in ad._id) {
    return ad._id.$oid;
  }
  if (typeof ad._id === 'string') {
    return ad._id;
  }
  return undefined;
}

const Views: React.FC<ViewsProps> = ({ className = '' }) => {
  const { data, loading, error } = useSeller();
  const [productId, setProductId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setProductId(localStorage.getItem('selectedProductid'));
    }
  }, []);

  // Find the product with the selected ID
  let pageview = 0;
  if (data && productId) {
    const product = data.data.find(
      (ad) => getAdId(ad) === productId
    );
    if (product && product.pageview) {
      pageview = Number(product.pageview) || 0;
    }
  }

  // Format views count
  const formatViews = (count: number): string => {
    if (count < 1000) return count.toString();
    if (count < 1000000) return `${(count / 1000).toFixed(1)}K`;
    return `${(count / 1000000).toFixed(1)}M`;
  };

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-full">
        <FaEye className="w-4 h-4 text-orange-500" />
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-semibold text-gray-900">
          {loading ? '...' : error ? 'Err' : formatViews(pageview)}
        </span>
        <span className="text-sm text-gray-500">
          {pageview === 1 ? 'View' : 'Views'}
        </span>
      </div>
    </div>
  );
};

export default Views;
