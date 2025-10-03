"use client";
import React from 'react';
import TipperTruck from '@/app/components/Forms/Services/Transportation/Cargo/TipperTruck/TipperTruck';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TipperTruckPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <TipperTruck />
    </PostServiceFormProvider>
  );
};

export default TipperTruckPage;