"use client";
import React from 'react';
import DigitalMarketing from '@/app/components/Forms/Services/Services/ITServices/DigitalMarketing/DigitalMarketing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DigitalMarketingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DigitalMarketing />
    </PostServiceFormProvider>
  );
};

export default DigitalMarketingPage;