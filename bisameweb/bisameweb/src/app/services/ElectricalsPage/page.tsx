"use client";
import React from 'react';
import Electricals from '@/app/components/Forms/Services/Trading/BuildingMaterials/Electricals/Electricals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ElectricalsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Electricals />
    </PostServiceFormProvider>
  );
};

export default ElectricalsPage;