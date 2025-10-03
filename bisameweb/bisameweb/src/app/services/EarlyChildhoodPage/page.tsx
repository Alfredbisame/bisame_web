"use client";
import React from 'react';
import EarlyChildhood from '@/app/components/Forms/Services/Services/School/EarlyChildhood/EarlyChildhood';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const EarlyChildhoodPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <EarlyChildhood />
    </PostServiceFormProvider>
  );
};

export default EarlyChildhoodPage;