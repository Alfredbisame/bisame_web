
import React from 'react';
import Accessories from '@/app/components/Forms/Accessories/Accessories';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const AccessoryPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Accessories />
    </PostAdFormProvider>
  );
};

export default AccessoryPage;
