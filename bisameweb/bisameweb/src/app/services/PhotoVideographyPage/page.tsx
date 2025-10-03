"use client";
import React from 'react';
import PhotoVideography from '@/app/components/Forms/Services/Services/ITServices/PhotoVideography/PhotoVideography';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PhotoVideographyPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PhotoVideography />
    </PostServiceFormProvider>
  );
};

export default PhotoVideographyPage;