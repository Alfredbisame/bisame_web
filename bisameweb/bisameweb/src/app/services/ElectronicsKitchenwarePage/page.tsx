"use client";
import React from 'react';
import ElectronicsKitchenware from '@/app/components/Forms/Services/Trading/Shop/ElectronicsKitchenware/ElectronicsKitchenware';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ElectronicsKitchenwarePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ElectronicsKitchenware />
    </PostServiceFormProvider>
  );
};

export default ElectronicsKitchenwarePage;