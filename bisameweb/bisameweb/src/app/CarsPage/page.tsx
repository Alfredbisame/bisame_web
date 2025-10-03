import React from 'react';
import Cars from '@/app/components/Forms/Cars/Cars';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const CarsPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Cars />
    </PostAdFormProvider>
  );
};

export default CarsPage;
