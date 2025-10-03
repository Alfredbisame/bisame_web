import React from 'react';
import Bus from '@/app/components/Forms/Buses/Bus';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const BusPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Bus />
    </PostAdFormProvider>
  );
};

export default BusPage;
