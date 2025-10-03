"use client";
import React from 'react';
import Hardware from '@/app/components/Forms/Services/Trading/GeneralGoods/Hardware/Hardware';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const HardwarePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Hardware />
    </PostServiceFormProvider>
  );
};

export default HardwarePage;