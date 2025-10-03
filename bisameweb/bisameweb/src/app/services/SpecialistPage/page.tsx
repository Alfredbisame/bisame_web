"use client";
import React from 'react';
import Specialist from '@/app/components/Forms/Services/Services/HealthProfessionals/Specialist/Specialist';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SpecialistPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Specialist />
    </PostServiceFormProvider>
  );
};

export default SpecialistPage;