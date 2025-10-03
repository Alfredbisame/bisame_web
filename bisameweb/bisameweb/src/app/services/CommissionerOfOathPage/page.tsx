"use client";
import React from 'react';
import CommissionerOfOathForm from '@/app/components/Forms/Services/Services/Others/CommissionerOfOath/CommissionerOfOathForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CommissionerOfOathPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CommissionerOfOathForm />
    </PostServiceFormProvider>
  );
};

export default CommissionerOfOathPage;