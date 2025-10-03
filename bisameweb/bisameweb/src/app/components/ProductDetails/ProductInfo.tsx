"use client";

import { FC } from 'react';
import { Product } from './ProductDetail';

interface ProductInfoProps {
  product: Product;
}

const ProductInfo: FC<ProductInfoProps> = ({ product }) => {
  // Handle reviews count - check if it's an array or a number
  const reviewsCount = typeof product.reviews === 'number'
    ? product.reviews
    : Array.isArray(product.reviews)
      ? product.reviews.length
      : 0;

  // Format price to remove non-numeric characters and add commas
  const formattedPrice = product.price && product.price !== 'N/A'
    ? (() => {
        const numericPrice = parseInt(product.price.replace(/[^0-9]/g, ''));
        return numericPrice === 0 
          ? 'Contact for Price'
          : `₵${numericPrice.toLocaleString()}`;
      })()
    : 'Contact for Price';

  const productDetails = [
    { label: 'Brand', value: product.brand || 'Not specified' },
    { label: 'Availability', value: product.availability || 'Available', isGreen: true },
    { label: 'Category', value: product.category || 'Not specified' },
    { label: 'Location', value: product.location || 'Not specified' }
  ];

  return (
    <>
      <div className="text-xl font-semibold">
        <span className="text-orange-500">{product.rating || '4.8'} Star Rating</span>
        <span className="ml-2">({reviewsCount} User feedback)</span>
      </div>
      
      <h1 className="text-2xl font-bold mt-2">
        {product.title}
      </h1>
      
      <div className="mt-6 space-y-3">
        {productDetails.map((item, index) => (
          <p key={index} className="flex items-center">
            <span className="font-bold min-w-[100px]">{item.label}:</span>
            <span className={item.isGreen ? 'text-green-500' : ''}>
              {item.value}
            </span>
          </p>
        ))}
      </div>
      
      <div className="text-3xl font-bold text-orange-500 mt-6">{formattedPrice}</div>
    </>
  );
};

export default ProductInfo;
