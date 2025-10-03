"use client";
import React from 'react';
import MobilePhonesTablets from '@/app/components/Forms/Services/Trading/Shop/MobilePhonesTablets/MobilePhonesTablets';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MobilePhonesTabletsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MobilePhonesTablets />
    </PostServiceFormProvider>
  );
};

export default MobilePhonesTabletsPage;