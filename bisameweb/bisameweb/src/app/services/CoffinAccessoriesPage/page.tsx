"use client";
import React from 'react';
import CoffinAccessories from '@/app/components/Forms/Services/Trading/Shop/CoffinAccessories/CoffinAccessories';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CoffinAccessoriesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CoffinAccessories />
    </PostServiceFormProvider>
  );
};

export default CoffinAccessoriesPage;