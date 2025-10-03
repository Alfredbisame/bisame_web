"use client";
import React from 'react';
import Jewelleries from '@/app/components/Forms/Services/Trading/Jewelleries/Jewelleries';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TradingJewelleriesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Jewelleries />
    </PostServiceFormProvider>
  );
};

export default TradingJewelleriesPage;