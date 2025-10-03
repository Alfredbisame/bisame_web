"use client";
import React from 'react';
import DrinksOnly from '@/app/components/Forms/Services/Trading/PubsBarSpot/DrinksOnly/DrinksOnly';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DrinksOnlyPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DrinksOnly />
    </PostServiceFormProvider>
  );
};

export default DrinksOnlyPage;