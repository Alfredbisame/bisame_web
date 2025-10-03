'use client';
import React from 'react';
import Suspension from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/Suspension/Suspension';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SuspensionPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Suspension />
    </PostServiceFormProvider>
  );
};

export default SuspensionPage;