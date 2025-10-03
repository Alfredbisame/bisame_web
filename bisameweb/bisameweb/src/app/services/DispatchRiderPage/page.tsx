"use client";
import React from 'react';
import DispatchRider from '@/app/components/Forms/Services/Transportation/Cargo/DispatchRider/DispatchRider';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DispatchRiderPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DispatchRider />
    </PostServiceFormProvider>
  );
};

export default DispatchRiderPage;