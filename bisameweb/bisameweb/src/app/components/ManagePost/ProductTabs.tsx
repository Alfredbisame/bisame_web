"use client";
import { useState } from 'react';
import { TabType } from './types';
import ActiveProducts from './ActiveProducts';
import ReviewProducts from './ReviewProducts';
import DeclinedProducts from './DeclinedProducts';
import ClosedProducts from './ClosedProducts';
import UpdateProducts from './UpdateProducts';

const ProductTabs = () => {
  const [activeTab, setActiveTab] = useState<TabType>('ACTIVE');
  
  const tabs: TabType[] = ['ACTIVE', 'REVIEW', 'DECLINED', 'UPDATE', 'CLOSED'];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'ACTIVE':
        return <ActiveProducts />;
      case 'REVIEW':
        return <ReviewProducts />;
      case 'DECLINED':
        return <DeclinedProducts />;
      case 'UPDATE':
        return <UpdateProducts />;
      case 'CLOSED':
        return <ClosedProducts />;
      default:
        return <ActiveProducts />;
    }
  };

  return (
    <div className="p-4 mt-10 mb-52 rounded-sm shadow-sm border border-gray-200">
      <div className="p-4 rounded-sm">
        <div className="border-b border-gray-200">
          <ul className="flex">
            {tabs.map((tab) => (
              <li key={tab} className="mr-6">
                <button
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 ${
                    activeTab === tab
                      ? 'text-orange-500 font-semibold border-b-2 border-orange-500'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Render the appropriate tab content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ProductTabs;




// "use client";
// import { useState } from 'react';
// import Image from 'next/image';
// import { FaMapMarkerAlt, FaStar } from 'react-icons/fa';

// type TabType = 'ACTIVE' | 'REVIEW' | 'DECLINED' | 'DRAFT' | 'CLOSED';

// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   image: string;
//   rating: number;
//   reviews: number;
//   location: string;
//   description: string;
//   badge?: {
//     text: string;
//     color: string;
//   };
// }

// const products: Product[] = [
//   {
//     id: 1,
//     name: "TOZO T6 True Wireless Earbuds Bluetooth Headphones",
//     price: 70,
//     image: "/s9.png",
//     rating: 5,
//     reviews: 738,
//     badge: {
//       text: "HOT",
//       color: "bg-red-500"
//     },
//     location: "Accra, Ghana",
//     description: "High-quality wireless earbuds with immersive sound and long battery life."
//   },
//   {
//     id: 2,
//     name: "Samsung Electronics Samsung Galaxy S21 5G",
//     price: 2300,
//     image: "/s10.png",
//     rating: 5,
//     reviews: 536,
//     location: "Accra, Ghana",
//     description: "Latest Samsung Galaxy S21 5G smartphone with advanced features and sleek design."
//   },
//   {
//     id: 3,
//     name: "Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/60Hz)",
//     price: 360,
//     image: "/s11.png",
//     rating: 5,
//     reviews: 423,
//     badge: {
//       text: "BEST DEALS",
//       color: "bg-blue-500"
//     },
//     location: "Accra, Ghana",
//     description: "Durable high-speed HDMI cable supporting 4K resolution and 60Hz refresh rate."
//   },
//   {
//     id: 4,
//     name: "Portable Washing Machine, 11lbs capacity Model 18NMF",
//     price: 80,
//     image: "/s12.png",
//     rating: 4,
//     reviews: 816,
//     location: "Accra, Ghana",
//     description: "Compact and portable washing machine with 11lbs capacity, perfect for small spaces."
//   }
// ];

// const ProductTabs = () => {
//   const [activeTab, setActiveTab] = useState<TabType>('ACTIVE');
  
//   const tabs: TabType[] = ['ACTIVE', 'REVIEW', 'DECLINED', 'DRAFT', 'CLOSED'];

//   // const RatingStars = ({ rating }: { rating: number }) => (
//   //   <div className="flex items-center">
//   //     {[...Array(5)].map((_, index) => (
//   //       <FaStar
//   //         key={index}
//   //         className={index < rating ? 'text-orange-500' : 'text-gray-500'}
//   //       />
//   //     ))}
//   //   </div>
//   // );

//   return (
//     <div className="p-4 mt-10 mb-52 rounded-sm shadow-sm border border-gray-200">
//       <div className="p-4 rounded-sm">
//         <div className="border-b border-gray-200">
//           <ul className="flex">
//             {tabs.map((tab) => (
//               <li key={tab} className="mr-6">
//                 <button
//                   onClick={() => setActiveTab(tab)}
//                   className={`pb-2 ${
//                     activeTab === tab
//                       ? 'text-orange-500 font-semibold border-b-2 border-orange-500'
//                       : 'text-gray-500 hover:text-gray-700'
//                   }`}
//                 >
//                   {tab}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
//           {products.map((product) => (
//             <div key={product.id} className="border p-2 relative transition-all duration-300 hover:bg-gray-100 hover:shadow-md hover:scale-105 cursor-pointer rounded-md">
//               {product.badge && (
//                 <div className="flex justify-between items-start">
//                   <span className={`${product.badge.color} text-white text-xs font-semibold px-2 py-1 rounded-sm`}>
//                     {product.badge.text}
//                   </span>
//                 </div>
//               )}
//               {/* <div className="aspect-square w-full relative overflow-hidden mb-2 rounded-md"> */}
//               <Image
//                 src={product.image}
//                 alt={product.name}
//                 width={150}
//                 height={150}
//                 className="w-full h-40 object-cover mt-2 rounded-md transition-transform duration-300 transform"
//               />
//               {/* </div> */}
//               <div className="mt-4">
//                 {/* <div className="flex items-center">
//                   <RatingStars rating={product.rating} />
//                   <span className="text-gray-500 text-sm ml-2">
//                     ({product.reviews})
//                   </span>
//                 </div> */}
//                 <h2 className="text-sm text-gray-700 font-semibold mt-2">
//                   {product.name}
//                 </h2>
//                 <p className="text-gray-500 text-xs line-clamp-2 overflow-hidden text-ellipsis mb-2">
//                  {product.description}
//                 </p>
//                   <p className="text-gray-500 text-xs mb-2 flex items-center">
//                 <FaMapMarkerAlt className="mr-1 text-orange-500" size={12} />
//                 {product.location}
//                 </p>
//                 <p className="text-orange-500 font-semibold mt-2">
//                   ₵{product.price}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductTabs;
