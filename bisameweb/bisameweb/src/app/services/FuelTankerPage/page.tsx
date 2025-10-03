"use client";
import React from 'react';
import FuelTanker from '@/app/components/Forms/Services/Transportation/Cargo/FuelTanker/FuelTanker';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FuelTankerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <FuelTanker />
    </PostServiceFormProvider>
  );
};

export default FuelTankerPage;