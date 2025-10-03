'use client';
import React from 'react';
import EstateDev from '@/app/components/Forms/Services/BuildingSkills/Construction/EstateDev/EstateDev';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const EstateDevPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <EstateDev />
    </PostServiceFormProvider>
  );
};

export default EstateDevPage;