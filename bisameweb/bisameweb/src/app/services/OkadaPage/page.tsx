"use client";
import React from 'react';
import Okada from '@/app/components/Forms/Services/Transportation/Passenger/Okada/Okada';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const OkadaPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Okada />
    </PostServiceFormProvider>
  );
};

export default OkadaPage;