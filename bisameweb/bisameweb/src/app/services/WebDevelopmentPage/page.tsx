"use client";
import React from 'react';
import WebDevelopment from '@/app/components/Forms/Services/Services/ITServices/WebDevelopment/WebDevelopment';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WebDevelopmentPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <WebDevelopment />
    </PostServiceFormProvider>
  );
};

export default WebDevelopmentPage;