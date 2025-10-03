"use client";
import React from 'react';
import ColdStore from '@/app/components/Forms/Services/Trading/Shop/ColdStore/ColdStore';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ColdStorePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ColdStore />
    </PostServiceFormProvider>
  );
};

export default ColdStorePage;