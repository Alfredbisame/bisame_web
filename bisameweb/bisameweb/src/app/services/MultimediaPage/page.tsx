"use client";
import React from 'react';
import Multimedia from '@/app/components/Forms/Services/Services/School/Multimedia/Multimedia';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MultimediaPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Multimedia />
    </PostServiceFormProvider>
  );
};

export default MultimediaPage;