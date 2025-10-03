"use client";
import React from 'react';
import Doctor from '@/app/components/Forms/Services/Services/HealthProfessionals/Doctor/Doctor';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DoctorPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Doctor />
    </PostServiceFormProvider>
  );
};

export default DoctorPage;