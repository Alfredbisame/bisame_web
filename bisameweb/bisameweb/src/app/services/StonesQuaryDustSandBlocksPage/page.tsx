"use client";
import React from 'react';
import StonesQuaryDustSandBlocks from '@/app/components/Forms/Services/Trading/BuildingMaterials/StonesQuaryDustSandBlocks/StonesQuaryDustSandBlocks';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const StonesQuaryDustSandBlocksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <StonesQuaryDustSandBlocks />
    </PostServiceFormProvider>
  );
};

export default StonesQuaryDustSandBlocksPage;