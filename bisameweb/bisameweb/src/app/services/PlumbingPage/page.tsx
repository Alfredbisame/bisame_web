"use client";
import React from 'react';
import Plumbing from '@/app/components/Forms/Services/Trading/BuildingMaterials/Plumbing/Plumbing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PlumbingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Plumbing />
    </PostServiceFormProvider>
  );
};

export default PlumbingPage;