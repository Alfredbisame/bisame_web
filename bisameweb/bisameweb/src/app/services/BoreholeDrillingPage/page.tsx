'use client';
import React from 'react';
import BoreholeDrilling from '@/app/components/Forms/Services/BuildingSkills/Construction/BoreholeDrilling/BoreholeDrilling';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BoreholeDrillingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <BoreholeDrilling />
    </PostServiceFormProvider>
  );
};

export default BoreholeDrillingPage;