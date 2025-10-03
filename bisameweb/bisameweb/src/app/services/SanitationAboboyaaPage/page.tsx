"use client";
import React from 'react';
import Aboboyaa from '@/app/components/Forms/Services/Transportation/Sanitation/Aboboyaa/Aboboyaa';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SanitationAboboyaaPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Aboboyaa />
    </PostServiceFormProvider>
  );
};

export default SanitationAboboyaaPage;