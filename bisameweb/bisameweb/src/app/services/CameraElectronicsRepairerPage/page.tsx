'use client';
import React from 'react';
import Camera from '@/app/components/Forms/Services/Repairer/Electronics/Camera/Camera';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CameraElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Camera />
    </PostServiceFormProvider>
  );
};

export default CameraElectronicsRepairerPage;