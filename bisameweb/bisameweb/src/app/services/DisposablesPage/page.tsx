"use client";
import React from 'react';
import Disposables from '@/app/components/Forms/Services/Trading/Shop/Disposables/Disposables';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DisposablesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Disposables />
    </PostServiceFormProvider>
  );
};

export default DisposablesPage;