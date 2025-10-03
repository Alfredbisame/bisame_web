'use client';
import React from 'react';
import AutoSpraying from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/AutoSpraying/AutoSpraying';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoSprayingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoSpraying />
    </PostServiceFormProvider>
  );
};

export default AutoSprayingPage;