"use client";
import React from 'react';
import SewingAccessories from '@/app/components/Forms/Services/Trading/Shop/SewingAccessories/SewingAccessories';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SewingAccessoriesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SewingAccessories />
    </PostServiceFormProvider>
  );
};

export default SewingAccessoriesPage;