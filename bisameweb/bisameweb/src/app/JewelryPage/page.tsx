import React from 'react';
import Jewelry from '../components/Forms/Jewelry/Jewelry';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const JewelryPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Jewelry />
    </PostAdFormProvider>
  );
};

export default JewelryPage;
