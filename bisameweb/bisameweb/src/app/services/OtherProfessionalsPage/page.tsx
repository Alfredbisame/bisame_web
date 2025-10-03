"use client";
import React from 'react';
import OtherProfessionalsForm from '@/app/components/Forms/Services/Services/Others/OtherProfessionals/OtherProfessionalsForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const OtherProfessionalsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <OtherProfessionalsForm />
    </PostServiceFormProvider>
  );
};

export default OtherProfessionalsPage;