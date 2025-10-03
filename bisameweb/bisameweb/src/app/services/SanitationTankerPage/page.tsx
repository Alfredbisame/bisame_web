"use client";
import React from 'react';
import SanitationTanker from '@/app/components/Forms/Services/Transportation/Sanitation/SanitationTanker/SanitationTanker';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SanitationTankerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SanitationTanker />
    </PostServiceFormProvider>
  );
};

export default SanitationTankerPage;