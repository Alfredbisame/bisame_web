
import React from 'react';
import ComputerAccessories from '@/app/components/Forms/ComputerAccessories/ComputerAccessories';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const ComputerAccessoriesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <ComputerAccessories />
    </PostAdFormProvider>
  );
};

export default ComputerAccessoriesPage;
