import React from 'react';
import Shoes from '../components/Forms/shoes/Shoes';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const ShoePage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Shoes />
    </PostAdFormProvider>
  );
};

export default ShoePage;
