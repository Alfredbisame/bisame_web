"use client";
import React from 'react';
import PetFoods from '@/app/components/Forms/Services/Trading/GeneralGoods/PetFoods/PetFoods';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PetFoodsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PetFoods />
    </PostServiceFormProvider>
  );
};

export default PetFoodsPage;