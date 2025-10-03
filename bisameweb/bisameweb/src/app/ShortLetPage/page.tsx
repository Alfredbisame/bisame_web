import React from 'react';
import ShortTermRental from '@/app/components/Forms/ShortLet/ShortTermRental';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const ShortLetPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <ShortTermRental />
    </PostAdFormProvider>
  );
};

export default ShortLetPage;
