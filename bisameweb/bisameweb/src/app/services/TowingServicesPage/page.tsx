"use client";
import React from 'react';
import TowingServices from '@/app/components/Forms/Services/Transportation/Cargo/TowingServices/TowingServices';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TowingServicesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <TowingServices />
    </PostServiceFormProvider>
  );
};

export default TowingServicesPage;