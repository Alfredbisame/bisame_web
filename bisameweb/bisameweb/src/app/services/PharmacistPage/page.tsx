"use client";
import React from 'react';
import Pharmacist from '@/app/components/Forms/Services/Services/HealthProfessionals/Pharmacist/Pharmacist';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PharmacistPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Pharmacist />
    </PostServiceFormProvider>
  );
};

export default PharmacistPage;