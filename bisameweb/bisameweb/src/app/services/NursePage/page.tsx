"use client";
import React from 'react';
import Nurse from '@/app/components/Forms/Services/Services/HealthProfessionals/Nurse/Nurse';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const NursePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Nurse />
    </PostServiceFormProvider>
  );
};

export default NursePage;