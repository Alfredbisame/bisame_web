"use client";
import React from 'react';
import DoctorHerbalTraditional from '@/app/components/Forms/Services/Services/HealthProfessionals/DoctorHerbalTraditional/DoctorHerbalTraditional';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DoctorHerbalTraditionalPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DoctorHerbalTraditional />
    </PostServiceFormProvider>
  );
};

export default DoctorHerbalTraditionalPage;