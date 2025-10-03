"use client";
import React from 'react';
import Towing from '@/app/components/Forms/Services/Transportation/Cargo/Towing/Towing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TowingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Towing />
    </PostServiceFormProvider>
  );
};

export default TowingPage;