"use client";
import React from 'react';
import HospitalsClinics from '@/app/components/Forms/Services/Services/HealthFacility/HospitalsClinics/HospitalsClinics';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const HospitalsClinicsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <HospitalsClinics />
    </PostServiceFormProvider>
  );
};

export default HospitalsClinicsPage;