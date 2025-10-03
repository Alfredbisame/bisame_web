"use client";
import React from 'react';
import LogisticsForm from '@/app/components/Forms/Services/Services/Others/Logistics/LogisticsForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LogisticsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <LogisticsForm />
    </PostServiceFormProvider>
  );
};

export default LogisticsPage;