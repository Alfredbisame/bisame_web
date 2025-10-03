"use client";
import React from 'react';
import CanopiesChairsSoundSystem from '@/app/components/Forms/Services/Services/Rentals/CanopiesChairsSoundSystem/CanopiesChairsSoundSystem';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CanopiesChairsSoundSystemPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CanopiesChairsSoundSystem />
    </PostServiceFormProvider>
  );
};

export default CanopiesChairsSoundSystemPage;