"use client";
import React from 'react';
import Ambulance from '@/app/components/Forms/Services/Transportation/Health/Ambulance/Ambulance';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AmbulancePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Ambulance />
    </PostServiceFormProvider>
  );
};

export default AmbulancePage;