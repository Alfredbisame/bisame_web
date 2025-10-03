"use client";
import React from 'react';
import Hearse from '@/app/components/Forms/Services/Transportation/Health/Hearse/Hearse';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const HearsePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Hearse />
    </PostServiceFormProvider>
  );
};

export default HearsePage;