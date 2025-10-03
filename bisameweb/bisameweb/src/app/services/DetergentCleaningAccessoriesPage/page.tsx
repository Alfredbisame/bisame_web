'use client';
import React from 'react';
import Detergent from '@/app/components/Forms/Services/Manufacturing/CleaningAccessories/Detergent/Detergent';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DetergentCleaningAccessoriesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Detergent />
    </PostServiceFormProvider>
  );
};

export default DetergentCleaningAccessoriesPage;