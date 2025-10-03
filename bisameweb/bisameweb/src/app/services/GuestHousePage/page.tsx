"use client";
import React from 'react';
import GuestHouse from '@/app/components/Forms/Services/Services/Lodging/GuestHouse/GuestHouse';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GuestHousePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GuestHouse />
    </PostServiceFormProvider>
  );
};

export default GuestHousePage;