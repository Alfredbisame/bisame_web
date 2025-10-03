'use client';
import React from 'react';
import PrintingPaper from '@/app/components/Forms/Services/MultimediaSkills/Graphics/PrintingPaper/PrintingPaper';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PrintingPaperGraphicsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PrintingPaper />
    </PostServiceFormProvider>
  );
};

export default PrintingPaperGraphicsPage;