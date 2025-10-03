"use client";
import React from 'react';
import VertinaryDoctor from '@/app/components/Forms/Services/Services/HealthProfessionals/VertinaryDoctor/VertinaryDoctor';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const VeterinaryDoctorPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <VertinaryDoctor />
    </PostServiceFormProvider>
  );
};

export default VeterinaryDoctorPage;