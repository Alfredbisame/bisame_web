"use client";
import React from 'react';
import AgroChemicals from '@/app/components/Forms/Services/Trading/Shop/AgroChemicals/AgroChemicals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AgroChemicalsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AgroChemicals />
    </PostServiceFormProvider>
  );
};

export default AgroChemicalsPage;