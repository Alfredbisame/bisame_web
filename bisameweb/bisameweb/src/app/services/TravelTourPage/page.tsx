"use client";
import React from 'react';
import TravelTourForm from '@/app/components/Forms/Services/Services/Others/TravelTour/TravelTourForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TravelTourPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <TravelTourForm />
    </PostServiceFormProvider>
  );
};

export default TravelTourPage;