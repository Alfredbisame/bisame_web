"use client";
import React from 'react';
import Electricals from '@/app/components/Forms/Services/Trading/Shop/Electricals/Electricals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ElectricalsShopPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Electricals />
    </PostServiceFormProvider>
  );
};

export default ElectricalsShopPage;