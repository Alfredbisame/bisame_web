"use client";
import React from 'react';
import BasicSchool from '@/app/components/Forms/Services/Services/School/BasicSchool/BasicSchool';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BasicSchoolPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <BasicSchool />
    </PostServiceFormProvider>
  );
};

export default BasicSchoolPage;