"use client";
import React from 'react';
import LowBed from '@/app/components/Forms/Services/Transportation/Cargo/LowBed/LowBed';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LowBedPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <LowBed />
    </PostServiceFormProvider>
  );
};

export default LowBedPage;