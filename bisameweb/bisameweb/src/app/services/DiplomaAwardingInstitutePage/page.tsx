"use client";
import React from 'react';
import DiplomaAwardingInstitute from '@/app/components/Forms/Services/Services/School/DiplomaAwardingInstitute/DiplomaAwardingInstitute';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DiplomaAwardingInstitutePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DiplomaAwardingInstitute />
    </PostServiceFormProvider>
  );
};

export default DiplomaAwardingInstitutePage;