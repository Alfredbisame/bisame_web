"use client";
import React from 'react';
import Motel from '@/app/components/Forms/Services/Services/Lodging/Motel/Motel';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MotelPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Motel />
    </PostServiceFormProvider>
  );
};

export default MotelPage;