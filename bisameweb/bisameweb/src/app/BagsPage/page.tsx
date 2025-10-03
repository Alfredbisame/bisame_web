import React from 'react';
import Bags from '../components/Forms/Bags/Bags';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const BagsPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Bags />
    </PostAdFormProvider>
  );
};

export default BagsPage;
