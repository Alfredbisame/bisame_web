"use client";
import React from 'react';
import FoodIngredients from '@/app/components/Forms/Services/Trading/GeneralGoods/FoodIngredients/FoodIngredients';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FoodIngredientsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <FoodIngredients />
    </PostServiceFormProvider>
  );
};

export default FoodIngredientsPage;