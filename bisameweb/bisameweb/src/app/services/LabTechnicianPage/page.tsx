"use client";
import React from 'react';
import LabTechnician from '@/app/components/Forms/Services/Services/HealthProfessionals/LabTechnician/LabTechnician';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LabTechnicianPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <LabTechnician />
    </PostServiceFormProvider>
  );
};

export default LabTechnicianPage;