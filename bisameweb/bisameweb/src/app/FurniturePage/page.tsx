import React from 'react';
import Furniture from '../components/Forms/Furniture/Furniture';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const FurniturePage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Furniture />
    </PostAdFormProvider>
  );
};

export default FurniturePage;
