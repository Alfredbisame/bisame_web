'use client';
import React from 'react';
import General from '@/app/components/Forms/Services/MultimediaSkills/Graphics/General/General';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GeneralGraphicsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <General />
    </PostServiceFormProvider>
  );
};

export default GeneralGraphicsPage;