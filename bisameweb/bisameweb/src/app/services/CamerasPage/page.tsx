"use client";
import React from 'react';
import Cameras from '@/app/components/Forms/Services/Trading/Shop/Cameras/Cameras';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CamerasPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Cameras />
    </PostServiceFormProvider>
  );
};

export default CamerasPage;