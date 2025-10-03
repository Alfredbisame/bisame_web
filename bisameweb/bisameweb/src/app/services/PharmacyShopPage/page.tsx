"use client";
import React from 'react';
import PharmacyShop from '@/app/components/Forms/Services/Services/HealthFacility/PharmarcyShop/PharmacyShop';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PharmacyShopPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PharmacyShop />
    </PostServiceFormProvider>
  );
};

export default PharmacyShopPage;