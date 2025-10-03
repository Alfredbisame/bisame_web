"use client";
import React from 'react';
import Trailer from '@/app/components/Forms/Services/Transportation/Cargo/Trailer/Trailer';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TrailerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Trailer />
    </PostServiceFormProvider>
  );
};

export default TrailerPage;