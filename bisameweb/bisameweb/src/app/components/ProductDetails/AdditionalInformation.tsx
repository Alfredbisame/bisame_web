"use client";

import { useEffect, useState } from 'react';
import useSWR from 'swr';


interface ProductData {
  _id: { $oid: string };
  title: string;
  brand: string;
  model: string;
  condition: string;
  screen: string;
  color: string;
  ram: string;
  os: string;
  display: string;
  resolution: string;
  storage: string;
  sim: string;
  card: string;
  main: string;
  selfie: string;
  battery: string;
  [key: string]: unknown;
}

const fetcher = (url: string) => fetch(url).then(res => res.json());

const AdditionalInformation = () => {
  const [productId, setProductId] = useState<string | null>(null);
  
  useEffect(() => {
    // Get product ID from localStorage when component mounts
    const storedProductId = localStorage.getItem('selectedProductId');
    if (storedProductId) {
      setProductId(storedProductId);
    }
  }, []);

  // Fetch all products using the same endpoint as ProductDetail
  const { data: allProducts, error: allProductsError } = useSWR('/api/home', fetcher, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
    dedupingInterval: 3600000, // 1 hour
    refreshInterval: 0, 
    refreshWhenHidden: false,
    refreshWhenOffline: false, 
    shouldRetryOnError: true,
    errorRetryCount: 3
  });

  if (allProductsError) return <div>Failed to load product information</div>;
  if (!allProducts) return <div>Loading product information...</div>;
  if (!productId) return <div>No product selected</div>;

  // Find the specific product from the fetched data
  const product = allProducts.find((p: ProductData) => p._id?.$oid === productId);

  if (!product) return <div>Product details not found</div>;

  return (
    <div className="md:col-span-3">
      <h2 className="text-xl font-semibold mb-6">Additional Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Brand</span>
            <span className="text-gray-600">{product.brand || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Model</span>
            <span className="text-gray-600">{product.model || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">RAM</span>
            <span className="text-gray-600">{product.ram || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Storage</span>
            <span className="text-gray-600">{product.storage || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">OS</span>
            <span className="text-gray-600">{product.os || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Condition</span>
            <span className="text-gray-600">{product.condition || 'N/A'}</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Display</span>
            <span className="text-gray-600">{product.display || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Screen Size</span>
            <span className="text-gray-600">{product.screen || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Resolution</span>
            <span className="text-gray-600">{product.resolution || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Battery</span>
            <span className="text-gray-600">{product.battery || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Color</span>
            <span className="text-gray-600">{product.color || 'N/A'}</span>
          </div>
          <div className="flex border-b pb-2">
            <span className="font-semibold w-1/3">Camera</span>
            <span className="text-gray-600">Main: {product.main || 'N/A'}, Selfie: {product.selfie || 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditionalInformation;



// "use client";

// const AdditionalInformation = () => {
//   return (
//     <div className="md:col-span-3">
//       <h2 className="text-xl font-semibold mb-6">Additional Information</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="space-y-4">
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">Model</span>
//             <span className="text-gray-600">MacBook Pro 2020</span>
//           </div>
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">Processor</span>
//             <span className="text-gray-600">Apple M1 Chip</span>
//           </div>
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">RAM</span>
//             <span className="text-gray-600">8GB Unified Memory</span>
//           </div>
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">Storage</span>
//             <span className="text-gray-600">256GB SSD</span>
//           </div>
//         </div>
//         <div className="space-y-4">
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">Display</span>
//             <span className="text-gray-600">13.3-inch Retina Display</span>
//           </div>
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">Battery</span>
//             <span className="text-gray-600">Up to 20 hours</span>
//           </div>
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">Weight</span>
//             <span className="text-gray-600">3.0 pounds (1.4 kg)</span>
//           </div>
//           <div className="flex border-b pb-2">
//             <span className="font-semibold w-1/3">Color</span>
//             <span className="text-gray-600">Space Gray</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdditionalInformation;
