"use client";
import React from 'react';
import Taxi from '@/app/components/Forms/Services/Transportation/Passenger/Taxi/Taxi';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TaxiPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Taxi />
    </PostServiceFormProvider>
  );
};

export default TaxiPage;