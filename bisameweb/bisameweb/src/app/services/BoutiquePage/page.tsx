"use client";
import React from 'react';
import Boutique from '@/app/components/Forms/Services/Trading/Shop/Boutique/Boutique';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BoutiquePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Boutique />
    </PostServiceFormProvider>
  );
};

export default BoutiquePage;