"use client";
import React from 'react';
import AllParts from '@/app/components/Forms/Services/Trading/AutoParts/AllParts/AllParts';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AllPartsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AllParts />
    </PostServiceFormProvider>
  );
};

export default AllPartsPage;