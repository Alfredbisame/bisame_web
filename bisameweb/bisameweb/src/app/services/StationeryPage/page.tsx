"use client";
import React from 'react';
import Stationery from '@/app/components/Forms/Services/Trading/Shop/Stationery/Stationery';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const StationeryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Stationery />
    </PostServiceFormProvider>
  );
};

export default StationeryPage;