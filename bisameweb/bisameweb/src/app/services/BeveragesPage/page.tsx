"use client";
import React from 'react';
import Beverages from '@/app/components/Forms/Services/Trading/GeneralGoods/Beverages/Beverages';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BeveragesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Beverages />
    </PostServiceFormProvider>
  );
};

export default BeveragesPage;