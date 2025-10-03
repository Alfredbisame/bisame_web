"use client";
import React from 'react';
import IronRodsCementPOP from '@/app/components/Forms/Services/Trading/BuildingMaterials/IronRodsCementPOP/IronRodsCementPOP';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const IronRodsCementPOPPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <IronRodsCementPOP />
    </PostServiceFormProvider>
  );
};

export default IronRodsCementPOPPage;