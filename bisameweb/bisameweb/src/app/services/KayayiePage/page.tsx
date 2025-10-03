"use client";
import React from 'react';
import Kayayie from '@/app/components/Forms/Services/Transportation/Cargo/Kayayie/Kayayie';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const KayayiePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Kayayie />
    </PostServiceFormProvider>
  );
};

export default KayayiePage;