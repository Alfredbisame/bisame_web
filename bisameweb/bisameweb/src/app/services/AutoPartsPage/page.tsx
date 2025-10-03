"use client";
import React from 'react';
import AutoParts from '@/app/components/Forms/Services/Trading/GeneralGoods/AutoParts/AutoParts';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoPartsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoParts />
    </PostServiceFormProvider>
  );
};

export default AutoPartsPage;