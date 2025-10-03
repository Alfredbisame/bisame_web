"use client";
import React from 'react';
import PlasticProducts from '@/app/components/Forms/Services/Trading/Shop/PlasticProducts/PlasticProducts';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PlasticProductsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PlasticProducts />
    </PostServiceFormProvider>
  );
};

export default PlasticProductsPage;