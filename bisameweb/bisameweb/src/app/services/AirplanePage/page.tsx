"use client";
import React from 'react';
import Airplane from '@/app/components/Forms/Services/Transportation/Passenger/Airplane/Airplane';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AirplanePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Airplane />
    </PostServiceFormProvider>
  );
};

export default AirplanePage;