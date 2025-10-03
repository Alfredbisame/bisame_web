"use client";
import React from 'react';
import KiaBigSmall from '@/app/components/Forms/Services/Transportation/Cargo/KiaBigSmall/KiaBigSmall';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const KiaBigSmallPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <KiaBigSmall />
    </PostServiceFormProvider>
  );
};

export default KiaBigSmallPage;