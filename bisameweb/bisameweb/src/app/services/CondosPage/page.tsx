"use client";
import React from 'react';
import Condos from '@/app/components/Forms/Services/Services/Lodging/Condos/Condos';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CondosPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Condos />
    </PostServiceFormProvider>
  );
};

export default CondosPage;