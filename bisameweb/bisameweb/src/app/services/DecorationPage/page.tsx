"use client";
import React from 'react';
import Decoration from '@/app/components/Forms/Services/Trading/BuildingMaterials/Decoration/Decoration';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DecorationPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Decoration />
    </PostServiceFormProvider>
  );
};

export default DecorationPage;