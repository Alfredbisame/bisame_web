"use client";
import React from 'react';
import AppDevelopment from '@/app/components/Forms/Services/Services/ITServices/AppDevelopment/AppDevelopment';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AppDevelopmentPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AppDevelopment />
    </PostServiceFormProvider>
  );
};

export default AppDevelopmentPage;