"use client";
import React from 'react';
import Dentist from '@/app/components/Forms/Services/Services/HealthProfessionals/Dentist/Dentist';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DentistPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Dentist />
    </PostServiceFormProvider>
  );
};

export default DentistPage;