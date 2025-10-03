'use client';

import React, { useEffect, useState } from 'react';
import SellerProfile from '@/app/components/ProductDetails/ProductInformation/SellerProfile';
import SellerStats from './SellerStats';
import CallSeller from './CallSeller';
import SellerAdsGrid from './SellerAdsGrid';
import { useSeller } from './useSeller';
import { useMemberSince } from './useMemberSince';
import LoadingSpinner from './LoadingSpinner';

const DEFAULT_SELLER = {
  name: 'Bisame Default Seller',
  image: '/Avatar1.png',
  memberSince: '2023',
  totalAds: 5,
  activeAds: 3,
  location: 'Achimota, Ghana',
  phoneNumber: '+2338000000000',
  upgrade: '',
};

const DEFAULT_PRODUCTS = [
  {
    promoted: null,
    _id: { $oid: '1' },
    pageid: '1',
    title: 'Default Product 1',
    image: [{ image_link: '/01.png' }],
    price: '10000',
    location: 'Achimota',
    description: 'This is a default product description.',
    category: 'Electronics',
    subcategory: 'Phones',
    childcategory: '',
    phone: '+2338000000000',
    status: 'active',
    postdate: '2024-01-01',
    info: { name: '', image: '', upgrade: '', date: '' },
    userid: 'default',
  },
  {
    promoted: null,
    _id: { $oid: '2' },
    pageid: '2',
    title: 'Default Product 1',
    image: [{ image_link: '/01.png' }],
    price: '10000',
    location: 'Achimota',
    description: 'This is a default product description.',
    category: 'Electronics',
    subcategory: 'Phones',
    childcategory: '',
    phone: '+2338000000000',
    status: 'active',
    postdate: '2024-01-01',
    info: { name: '', image: '', upgrade: '', date: '' },
    userid: 'default',
  },
  {
    promoted: null,
    _id: { $oid: '3' },
    pageid: '3',
    title: 'Default Product 2',
    image: [{ image_link: '/02.png' }],
    price: '20000',
    location: 'Achimota',
    description: 'Another default product.',
    category: 'Fashion',
    subcategory: 'Clothing',
    childcategory: '',
    phone: '+2338000000000',
    status: 'active',
    postdate: '2024-01-02',
    info: { name: '', image: '', upgrade: '', date: '' },
    userid: 'default',
  },
];

interface SellerDetailsProps {
  productId?: string;
}

const SellerDetails: React.FC<SellerDetailsProps> = ({ productId: propProductId }) => {
  // Get productId from props or localStorage
  const [productId, setProductId] = useState<string | undefined>(propProductId);
  useEffect(() => {
    if (!propProductId && typeof window !== 'undefined') {
      const id = localStorage.getItem('selectedProductId') || undefined;
      setProductId(id);
    }
  }, [propProductId]);

  // Always call hooks, even if returning early
  const { data, loading, error } = useSeller(productId);
  const memberSince = useMemberSince(data?.datetime);

  // Now you can return early
  if (!productId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="w-full mx-auto sm:px-6 md:px-52 lg:px-56 sm:py-6 md:py-8">
          {/* Header */}
          <div className="flex items-center mb-6">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {DEFAULT_SELLER.name}&apos;s Store
            </h1>
          </div>

          {/* Seller Profile Section */}
          <div className="rounded-md shadow-sm mb-6">
            <SellerProfile
              sellerName={DEFAULT_SELLER.name}
              sellerImage={DEFAULT_SELLER.image}
              memberSince={DEFAULT_SELLER.memberSince}
            />
            {/* Stats Section */}
            <div className="px-4 pb-4">
              <SellerStats
                totalAds={DEFAULT_SELLER.totalAds}
                activeAds={DEFAULT_SELLER.activeAds}
                memberSince={DEFAULT_SELLER.memberSince}
                location={DEFAULT_SELLER.location}
                showTrends={false}
                phoneNumber={DEFAULT_SELLER.phoneNumber}
              />
              <CallSeller sellerId={undefined} onCall={() => {}} />
            </div>
          </div>

          {/* Products Section */}
          <div className="rounded-sm shadow-sm p-4 sm:p-6">
            <div className="flex justify-between items-center mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                All Ads ({DEFAULT_SELLER.totalAds})
              </h2>
            </div>
            <SellerAdsGrid products={DEFAULT_PRODUCTS} isLoading={false} />
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoadingSpinner 
          message="Loading seller data..." 
          size="lg" 
          className="min-h-screen"
        />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Unable to Load Seller Data</h3>
          <p className="text-gray-600 mb-4">We encountered an issue while loading the seller information.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full mx-auto sm:px-6 md:px-52 lg:px-56 sm:py-6 md:py-8">
        {/* Header */}
        <div className="flex items-center mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {data.name}&apos;s Store
          </h1>
        </div>

        {/* Seller Profile Section */}
        <div className="rounded-md shadow-sm mb-6">
          <SellerProfile
            sellerName={data.name}
            sellerImage={data.profile}
            memberSince={memberSince}
          />
          {/* Stats Section */}
          <div className="px-4 pb-4">
            <SellerStats
              totalAds={data.ads}
              activeAds={data.active}
              memberSince={memberSince}
              location={data.data[0]?.location || ''}
              showTrends={false}
              phoneNumber={data.phone}
            />
            <CallSeller sellerId={data.data[0]?.userid} phoneNumber={data.phone} />
          </div>
        </div>

        {/* Products Section */}
        <div className="rounded-sm shadow-sm p-4 sm:p-6">
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-600">
              All Ads ({data.ads})
            </h2>
          </div>
          <SellerAdsGrid products={data.data.map(ad => ({
            ...ad,
            childcategory: ad.childcategory ?? '',
            status: ad.status ?? '',
            postdate: ad.postdate ?? '',
          }))} isLoading={loading} />
        </div>
      </div>
    </div>
  );
};

export default SellerDetails;
