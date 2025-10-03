"use client";
import React from 'react';
import BibleSchool from '@/app/components/Forms/Services/Services/School/BibleSchool/BibleSchool';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BibleSchoolPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <BibleSchool />
    </PostServiceFormProvider>
  );
};

export default BibleSchoolPage;