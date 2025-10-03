'use client';
import React from 'react';
import SolarInstallation from '@/app/components/Forms/Services/BuildingSkills/Finishing/SolarInstallation/SolarInstallation';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SolarInstallationPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SolarInstallation />
    </PostServiceFormProvider>
  );
};

export default SolarInstallationPage;