"use client";
import React from 'react';
import University from '@/app/components/Forms/Services/Services/School/University/University';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const UniversityPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <University />
    </PostServiceFormProvider>
  );
};

export default UniversityPage;