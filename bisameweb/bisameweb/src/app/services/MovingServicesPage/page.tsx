"use client";
import React from 'react';
import MovingServices from '@/app/components/Forms/Services/Transportation/Cargo/MovingServices/MovingServices';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MovingServicesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MovingServices />
    </PostServiceFormProvider>
  );
};

export default MovingServicesPage;