import React from 'react';
import Truck from '@/app/components/Forms/Trucks/Truck';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const TruckPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Truck />
    </PostAdFormProvider>
  );
};

export default TruckPage;
