"use client";
import React from 'react';
import WoodBamboo from '@/app/components/Forms/Services/Trading/BuildingMaterials/WoodBamboo/WoodBamboo';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WoodBambooPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <WoodBamboo />
    </PostServiceFormProvider>
  );
};

export default WoodBambooPage;