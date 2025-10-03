"use client";
import React from 'react';
import Scaffolding from '@/app/components/Forms/Services/Trading/BuildingMaterials/Scaffolding/Scaffolding';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ScaffoldingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Scaffolding />
    </PostServiceFormProvider>
  );
};

export default ScaffoldingPage;