import React from 'react';
import Clothing from '../components/Forms/Clothing/Clothing';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const ClothingPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Clothing />
    </PostAdFormProvider>
  );
};

export default ClothingPage;
