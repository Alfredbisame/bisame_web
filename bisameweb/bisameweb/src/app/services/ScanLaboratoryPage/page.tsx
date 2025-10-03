"use client";
import React from 'react';
import ScanLaboratory from '@/app/components/Forms/Services/Services/HealthFacility/ScanLaboratory/ScanLaboratory';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ScanLaboratoryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ScanLaboratory />
    </PostServiceFormProvider>
  );
};

export default ScanLaboratoryPage;