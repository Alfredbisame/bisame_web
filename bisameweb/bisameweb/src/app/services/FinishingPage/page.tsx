"use client";
import React from 'react';
import Finishing from '@/app/components/Forms/Services/Trading/BuildingMaterials/Finishing/Finishing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FinishingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Finishing />
    </PostServiceFormProvider>
  );
};

export default FinishingPage;