"use client";
import React from 'react';
import Hotel from '@/app/components/Forms/Services/Services/Lodging/Hotel/Hotel';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const HotelPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Hotel />
    </PostServiceFormProvider>
  );
};

export default HotelPage;