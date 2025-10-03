"use client";
import React from 'react';
import Toiletries from '@/app/components/Forms/Services/Trading/Shop/Toiletries/Toiletries';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ToiletriesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Toiletries />
    </PostServiceFormProvider>
  );
};

export default ToiletriesPage;