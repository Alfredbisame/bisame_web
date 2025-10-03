"use client";
import React from 'react';
import Fashion from '@/app/components/Forms/Services/Services/School/Fashion/Fashion';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FashionPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Fashion />
    </PostServiceFormProvider>
  );
};

export default FashionPage;