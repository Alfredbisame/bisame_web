"use client";
import React from 'react';
import MiniBus from '@/app/components/Forms/Services/Transportation/Passenger/MiniBus/MiniBus';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MiniBusPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MiniBus />
    </PostServiceFormProvider>
  );
};

export default MiniBusPage;