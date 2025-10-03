"use client";
import React from 'react';
import SatelliteMultiTVInstallation from '@/app/components/Forms/Services/Services/ITServices/SatelliteMultiTVInstallation/SatelliteMultiTVInstallation';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SatelliteMultiTVInstallationPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SatelliteMultiTVInstallation />
    </PostServiceFormProvider>
  );
};

export default SatelliteMultiTVInstallationPage;