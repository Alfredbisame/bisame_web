"use client";
import React from 'react';
import Bus from '@/app/components/Forms/Services/Transportation/Passenger/Bus/Bus';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BusPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Bus />
    </PostServiceFormProvider>
  );
};

export default BusPage;