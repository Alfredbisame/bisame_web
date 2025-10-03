"use client";
import React from 'react';
import MachineWorksForm from '@/app/components/Forms/Services/Services/Others/MachineWorks/MachineWorksForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MachineWorksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MachineWorksForm />
    </PostServiceFormProvider>
  );
};

export default MachineWorksPage;