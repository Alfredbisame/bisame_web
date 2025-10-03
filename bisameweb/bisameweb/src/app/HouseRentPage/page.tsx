import React from 'react';
import HouseRent from '@/app/components/Forms/HouseRent/HouseRent';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const HouseRentPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <HouseRent />
    </PostAdFormProvider>
  );
};

export default HouseRentPage;
