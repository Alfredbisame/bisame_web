"use client";
import React from 'react';
import CarRentals from '@/app/components/Forms/Services/Services/Rentals/CarRentals/CarRentals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CarRentalsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CarRentals />
    </PostServiceFormProvider>
  );
};

export default CarRentalsPage;