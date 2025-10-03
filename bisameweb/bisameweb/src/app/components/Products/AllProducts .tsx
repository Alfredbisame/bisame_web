"use client";
import ProductGrid from '@/app/components/Products/ProductGrid';
import { useState } from 'react';

interface Product {
  promoted?: boolean | null;
  _id?: {
    $oid: string;
  };
  pageid?: string;
  title?: string;
  image?: Array<{ image_link: string }> | string;
  price?: string | number;
  location?: string;
  description?: string;
  category?: string;
  subcategory?: string;
  userid?: string;
  id?: string;
  name?: string;
  rating?: number;
  reviews?: number;
  badge?: {
    text: string;
    color: string;
  };
}

interface AllProductsProps {
  products: Product[];
}

const AllProducts: React.FC<AllProductsProps> = ({ products }) => {
   const [currentPage, setCurrentPage] = useState(1);
   const itemsPerPage = 16;
    const defaultProducts  = [
      {
        id: '1',
        name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones',
        image: '/s1.png',
        price: 70,
        rating: 5,
        reviews: 738,
        badge: {
          text: 'HOT',
          color: 'bg-red-500',
        },
      },
      {
        id: '2',
        name: 'Sony WH-1000XM5 Noise Cancelling Headphones',
        image: '/s2.png',
        price: 399,
        rating: 4.9,
        reviews: 1200,
        badge: {
          text: 'NEW',
          color: 'bg-blue-500',
        },
      },
      {
        id: '3',
        name: 'Bose QuietComfort 45 Noise Cancelling Headphones',
        image: '/s3.png',
        price: 329,
        rating: 4.8,
        reviews: 950,
        badge: {
          text: 'BESTSELLER',
          color: 'bg-green-500',
        },
      },
      {
        id: '4',
        name: 'Apple AirPods Pro (2nd Generation)',
        image: '/s4.png',
        price: 249,
        rating: 4.9,
        reviews: 1500,
        badge: {
          text: 'POPULAR',
          color: 'bg-yellow-500',
        },
      },
      {
        id: '5',
        name: 'Jabra Elite 7 Pro True Wireless Earbuds',
        image: '/s5.png',
        price: 199,
        rating: 4.7,
        reviews: 600,
        badge: {
          text: 'NEW',
          color: 'bg-blue-500',
        },
      },
      {
        id: '6',
        name: 'Sennheiser Momentum True Wireless 3',
        image: '/s6.png',
        price: 249,
        rating: 4.8,
        reviews: 800,
        badge: {
          text: 'PREMIUM',
          color: 'bg-purple-500',
        },
      },
      {
        id: '7',
        name: 'Anker Soundcore Liberty Air 2 Pro',
        image: '/s7.png',
        price: 129,
        rating: 4.6,
        reviews: 1100,
        badge: {
          text: 'SALE',
          color: 'bg-orange-500',
        },
      },
      {
        id: '8',
        name: 'Beats Studio Buds True Wireless Earbuds',
        image: '/s8.png',
        price: 149,
        rating: 4.5,
        reviews: 900,
        badge: {
          text: 'TRENDING',
          color: 'bg-pink-500',
        },
      },
      {
        id: '9',
        name: 'Samsung Galaxy Buds2 Pro',
        image: '/s9.png',
        price: 229,
        rating: 4.7,
        reviews: 700,
        badge: {
          text: 'FEATURED',
          color: 'bg-teal-500',
        },
      },
      {
        id: '10',
        name: 'Skullcandy Indy Evo True Wireless Earbuds',
        image: '/s10.png',
        price: 59,
        rating: 4.4,
        reviews: 500,
        badge: {
          text: 'BUDGET',
          color: 'bg-gray-500',
        },
      },
      {
        id: '11',
        name: 'Bang & Olufsen Beoplay EX',
        image: '/s11.png',
        price: 399,
        rating: 4.8,
        reviews: 400,
        badge: {
          text: 'LUXURY',
          color: 'bg-indigo-500',
        },
      },
      {
        id: '12',
        name: 'JBL Live Pro+ TWS True Wireless Earbuds',
        image: '/s12.png',
        price: 179,
        rating: 4.6,
        reviews: 650,
        badge: {
          text: 'BEST VALUE',
          color: 'bg-lime-500',
        },
      },
      {
        id: '13',
        name: 'Plantronics BackBeat Pro 2',
        image: '/s13.png',
        price: 299,
        rating: 4.5,
        reviews: 850,
        badge: {
          text: 'CLASSIC',
          color: 'bg-cyan-500',
        },
      },
      {
        id: '14',
        name: 'Razer Opus X Wireless Headphones',
        image: '/s14.png',
        price: 99,
        rating: 4.3,
        reviews: 300,
        badge: {
          text: 'GAMING',
          color: 'bg-red-700',
        },
      },
      {
        id: '15',
        name: 'Audio-Technica ATH-M50xBT2',
        image: '/s15.png',
        price: 199,
        rating: 4.7,
        reviews: 1200,
        badge: {
          text: 'PRO AUDIO',
          color: 'bg-amber-500',
        },
      },
      {
        id: '16',
        name: 'Xiaomi Redmi Buds 3 Lite',
        image: '/s16.png',
        price: 29,
        rating: 4.2,
        reviews: 700,
        badge: {
          text: '25% OFF',
          color: 'bg-yellow-300',
        },
      },
      {
        id: '17',
        name: 'Huawei FreeBuds Pro 2',
        image: '/s17.png',
        price: 199,
        rating: 4.6,
        reviews: 800,
        badge: {
          text: 'INNOVATIVE',
          color: 'bg-violet-500',
        },
      },
      {
        id: '18',
        name: 'OnePlus Buds Pro 2',
        image: '/s18.png',
        price: 129,
        rating: 4.5,
        reviews: 1000,
        badge: {
          text: 'FAST CHARGING',
          color: 'bg-fuchsia-500',
        },
      },
      {
        id: '19',
        name: 'Google Pixel Buds Pro',
        image: '/s19.png',
        price: 199,
        rating: 4.7,
        reviews: 900,
        badge: {
          text: 'ANDROID COMPATIBLE',
          color: 'bg-emerald-500',
        },
      },
      {
        id: '20',
        name: 'Marshall Minor III True Wireless Earbuds',
        image: '/s20.png',
        price: 149,
        rating: 4.4,
        reviews: 500,
        badge: {
          text: 'ICONIC DESIGN',
          color: 'bg-slate-500',
        },
      },
      {
        id: '21',
        name: 'Creative Outlier Air V3',
        image: '/s21.png',
        price: 79,
        rating: 4.3,
        reviews: 400,
        badge: {
          text: 'COMPACT',
          color: 'bg-stone-500',
        },
      },
      {
        id: '22',
        name: 'Edifier W820NB Hybrid Noise Cancelling Headphones',
        image: '/s22.png',
        price: 89,
        rating: 4.5,
        reviews: 600,
        badge: {
          text: 'VALUE FOR MONEY',
          color: 'bg-zinc-500',
        },
      },
      {
        id: '23',
        name: 'HyperX Cloud Stinger Core Wireless Gaming Headset',
        image: '/s23.png',
        price: 69,
        rating: 4.2,
        reviews: 350,
        badge: {
          text: 'GAMING READY',
          color: 'bg-rose-500',
        },
      },
      {
        id: '24',
        name: 'SteelSeries Arctis Nova Pro Wireless',
        image: '/s24.png',
        price: 349,
        rating: 4.8,
        reviews: 500,
        badge: {
          text: 'ULTRA GAMING',
          color: 'bg-black',
        },
      },
    ];
  
    // Use passed products or fall back to default products
const displayProducts = products && products.length > 0 ? products : defaultProducts;

 // Map API products to the format expected by ProductGrid if needed
const formattedProducts = displayProducts.map(product => ({
  id: product.id || (product as Product)._id?.$oid || '',
  name: product.name || ('title' in product ? product.title : '') || '',
  image: typeof product.image === 'string' ? product.image : 
         Array.isArray(product.image) && product.image.length > 0 ? 
         product.image[0].image_link : '/s1.png',
  price: typeof product.price === 'number' ? product.price : 
         typeof product.price === 'string' ? parseFloat(product.price) || 0 : 0,
  rating: typeof product.rating === 'number' ? product.rating : 4,
  reviews: typeof product.reviews === 'number' ? product.reviews : 100,
  badge: product.badge || ('promoted' in product && product.promoted ? {
    text: 'FEATURED',
    color: 'bg-orange-500',
  } : undefined),
  description: 'description' in product ? product.description! : '',
  location: 'location' in product ? product.location! : '',
}));
  
  
  // Calculate pagination values
  const totalItems = formattedProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = formattedProducts.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return (
     <ProductGrid
      products={currentProducts} // Pass only current page's products
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={handlePageChange}
    />
  );
};

export default AllProducts;
