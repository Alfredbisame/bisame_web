"use client";
import React from 'react';
import FabricsLaces from '@/app/components/Forms/Services/Trading/Shop/FabricsLaces/FabricsLaces';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FabricsLacesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <FabricsLaces />
    </PostServiceFormProvider>
  );
};

export default FabricsLacesPage;