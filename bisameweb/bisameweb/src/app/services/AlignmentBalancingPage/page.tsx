'use client';
import React from 'react';
import AlignmentBalancing from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/AlignmentBalancing/AlignmentBalancing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AlignmentBalancingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AlignmentBalancing />
    </PostServiceFormProvider>
  );
};

export default AlignmentBalancingPage;
