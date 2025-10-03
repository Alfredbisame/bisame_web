"use client";
import React from 'react';
import Beddings from '@/app/components/Forms/Services/Trading/Shop/Beddings/Beddings';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BeddingsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Beddings />
    </PostServiceFormProvider>
  );
};

export default BeddingsPage;