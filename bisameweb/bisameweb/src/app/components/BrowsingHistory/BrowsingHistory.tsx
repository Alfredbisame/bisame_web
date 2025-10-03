"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';
import Pagination from '../ui/Pagination';

interface Product {
  id: number;
  title: string;
  description: string;
  location: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: {
    text: string;
    color: string;
  };
}

const products: Product[] = [
  {
    id: 1,
    title: "TOZO T6 True Wireless Earbuds Bluetooth Headphones",
    description: "TOZO T6 True Wireless Earbuds Bluetooth Headphones with Wireless Charging Case, IPX8 Waterproof, 6D Stereo Sound, Touch Control, 30H Playtime for Sports, Work, and Home",
    location: "Accra, Ghana",
    name: "TOZO T6 True Wireless Earbuds",
    price: 70,
    image: "/s1.png",
    rating: 4.5,
    reviews: 738,
    badge: {
      text: "HOT",
      color: "bg-red-500"
    }
  },
  {
    id: 2,
    title: "Samsung Electronics Samsung Galaxy S21 5G",
    description: "Samsung Galaxy S21 5G, Factory Unlocked Android Cell Phone, 128GB of Storage, 6.2\" Display, 64MP Camera, Long-Lasting Battery, Phantom Gray",
    location: "Accra, Ghana",
    name: "Samsung Electronics Samsung Galaxy S21 5G",
    price: 2300,
    image: "/s4.png",
    rating: 4.5,
    reviews: 536
  },
  {
    id: 3,
    title: "Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/60Hz)",
    description: "Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/60Hz) - 6 Feet",
    location: "Accra, Ghana",
    name: "Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/60Hz)",
    price: 360,
    image: "/s8.png",
    rating: 4.5,
    reviews: 423,
    badge: {
      text: "BEST DEALS",
      color: "bg-blue-500"
    }
  },
  {
    id: 4,
    title: "Portable Washing Machine, 11lbs capacity Model 18NMF",
    description: "Portable Washing Machine, 11lbs capacity Model 18NMF, Compact Mini Washing Machine with Spin Dryer, Ideal for Apartments, Dorms, and Small Spaces",
    location: "Accra, Ghana",
    name: "Portable Washing Machine, 11lbs capacity Model 18NMF",
    price: 80,
    image: "/s21.png",
    rating: 4.5,
    reviews: 816
  }
];

const BrowsingHistory = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4;

  // const handlePrevPage = () => {
  //   setCurrentPage(prev => prev > 1 ? prev - 1 : prev);
  // };
  
  // const handleNextPage = () => {
  //   setCurrentPage(prev => prev < totalPages ? prev + 1 : prev);
  // };
  
  // const RatingStars = ({ rating }: { rating: number }) => {
  //   return (
  //     <div className="flex text-orange-500">
  //       {[...Array(Math.floor(rating))].map((_, i) => (
  //         <FaStar key={i} />
  //       ))}
  //       {rating % 1 !== 0 && <FaStarHalfAlt />}
  //     </div>
  //   );
  // };
  
  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="border border-gray-200 rounded-sm shadow-sm mt-4 mb-12 p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">BROWSING HISTORY</h2>
            <Link href="#" className="text-orange-500 flex items-center">
              View All
              <FaArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="border p-2 relative transition-all duration-300 hover:bg-gray-100 hover:shadow-md hover:scale-105 cursor-pointer rounded-md">
                {/* {product.badge && (
                  <span className={`absolute top-2 left-2 ${product.badge.color} text-white text-xs font-semibold px-2 py-1 rounded`}>
                    {product.badge.text}
                  </span>
                )} */}
                <Image
                  src={product.image}
                  alt={product.name}
                  width={150}
                  height={150}
                  className="w-full h-40 object-cover mb-4"
                />
                {/* <div className="flex items-center mb-2">
                  <RatingStars rating={product.rating} />
                  <span className="text-gray-500 text-sm ml-2">
                    ({product.reviews})
                  </span>
                </div> */}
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
                    ₵{product.price.toFixed(2)}
                  </p>
                  {/* <p className="text-gray-500 text-xs">{product.phone}</p> */}
                </div>
              </div>
            ))}
          </div>
          
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          {/* <div className="flex justify-center items-center mt-6">
            <button 
              onClick={handlePrevPage}
              className="text-orange-500 border border-orange-500 rounded-full p-2"
            >
              <FaArrowLeft />
            </button>
            <div className="flex space-x-2 mx-4">
              {[...Array(totalPages)].map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    currentPage === i + 1 ? 'bg-orange-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button 
              onClick={handleNextPage}
              className="text-orange-500 border border-orange-500 rounded-full p-2"
            >
              <FaArrowRight />
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default BrowsingHistory;
