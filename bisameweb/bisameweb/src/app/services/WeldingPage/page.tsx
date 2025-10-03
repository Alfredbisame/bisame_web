'use client';
import React from 'react';
import Welding from '@/app/components/Forms/Services/BuildingSkills/Construction/Welding/Welding';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WeldingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Welding />
    </PostServiceFormProvider>
  );
};

export default WeldingPage;