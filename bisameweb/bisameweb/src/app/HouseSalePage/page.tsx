import React from 'react';
import HouseSale from '@/app/components/Forms/HouseSale/HouseSale';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const HouseSalePage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <HouseSale />
    </PostAdFormProvider>
  );
};

export default HouseSalePage;
