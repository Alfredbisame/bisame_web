'use client';

import React from 'react';
import SellerDetails from '../components/Seller/SellerDetails';

const SellerPage: React.FC = () => {
  // SellerDetails will pick up sellerId from localStorage if not provided
  return <SellerDetails />;
};

export default SellerPage;
