"use client";
import React from 'react';
import Pragya from '@/app/components/Forms/Services/Transportation/Passenger/Pragya/Pragya';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PragyaPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Pragya />
    </PostServiceFormProvider>
  );
};

export default PragyaPage;