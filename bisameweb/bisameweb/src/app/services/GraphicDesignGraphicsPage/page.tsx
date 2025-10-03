'use client';
import React from 'react';
import GraphicDesign from '@/app/components/Forms/Services/MultimediaSkills/Graphics/GraphicDesign/GraphicDesign';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GraphicDesignGraphicsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GraphicDesign />
    </PostServiceFormProvider>
  );
};

export default GraphicDesignGraphicsPage;