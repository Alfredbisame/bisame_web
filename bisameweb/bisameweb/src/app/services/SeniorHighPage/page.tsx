"use client";
import React from 'react';
import SeniorHigh from '@/app/components/Forms/Services/Services/School/SeniorHigh/SeniorHigh';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SeniorHighPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SeniorHigh />
    </PostServiceFormProvider>
  );
};

export default SeniorHighPage;