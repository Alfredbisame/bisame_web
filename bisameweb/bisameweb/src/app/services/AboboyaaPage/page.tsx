"use client";
import React from 'react';
import Aboboyaa from '@/app/components/Forms/Services/Transportation/Cargo/Aboboyaa/Aboboyaa';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AboboyaaPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Aboboyaa />
    </PostServiceFormProvider>
  );
};

export default AboboyaaPage;