"use client";
import React from 'react';
import Accessories from '@/app/components/Forms/Services/Trading/Shop/Accessories/Accessories';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AccessoriesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Accessories />
    </PostServiceFormProvider>
  );
};

export default AccessoriesPage;