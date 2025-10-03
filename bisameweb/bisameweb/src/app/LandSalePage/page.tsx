import React from 'react';
import LandSale from '@/app/components/Forms/LandSale/LandSale';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const LandSalePage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <LandSale />
    </PostAdFormProvider>
  );
};

export default LandSalePage;
