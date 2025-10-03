import React from 'react';
import LandRental from '@/app/components/Forms/LandRental/LandRental';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const LandRentalPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <LandRental />
    </PostAdFormProvider>
  );
};

export default LandRentalPage;
