'use client';
import type React from 'react';
import Upholstery from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/Upholstery/Upholstery';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const UpholsteryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Upholstery />
    </PostServiceFormProvider>
  );
};

export default UpholsteryPage;