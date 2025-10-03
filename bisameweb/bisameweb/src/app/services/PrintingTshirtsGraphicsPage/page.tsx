'use client';
import React from 'react';
import PrintingTshirts from '@/app/components/Forms/Services/MultimediaSkills/Graphics/PrintingTshirts/PrintingTshirts';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PrintingTshirtsGraphicsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PrintingTshirts />
    </PostServiceFormProvider>
  );
};

export default PrintingTshirtsGraphicsPage;