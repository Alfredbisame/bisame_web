"use client";
import React from 'react';
import WaterTanker from '@/app/components/Forms/Services/Transportation/Cargo/WaterTanker/WaterTanker';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WaterTankerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <WaterTanker />
    </PostServiceFormProvider>
  );
};

export default WaterTankerPage;