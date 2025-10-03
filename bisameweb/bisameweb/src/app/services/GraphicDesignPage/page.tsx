"use client";
import React from 'react';
import GraphicDesign from '@/app/components/Forms/Services/Services/ITServices/GraphicDesign/GraphicDesign';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GraphicDesignPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GraphicDesign />
    </PostServiceFormProvider>
  );
};

export default GraphicDesignPage;