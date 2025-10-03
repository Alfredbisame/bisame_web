"use client";
import React from 'react';
import ComputersLaptops from '@/app/components/Forms/Services/Trading/Shop/ComputersLaptops/ComputersLaptops';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ComputersLaptopsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ComputersLaptops />
    </PostServiceFormProvider>
  );
};

export default ComputersLaptopsPage;