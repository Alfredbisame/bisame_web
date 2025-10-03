"use client";
import React from 'react';
import DrinksFood from '@/app/components/Forms/Services/Trading/PubsBarSpot/DrinksFood/DrinksFood';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DrinksFoodPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DrinksFood />
    </PostServiceFormProvider>
  );
};

export default DrinksFoodPage;