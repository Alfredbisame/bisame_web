import React from 'react';
import { LaptopsComputers } from '@/app/components/Forms/LaptopComputers';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const LaptopsComputersPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <LaptopsComputers />
    </PostAdFormProvider>
  );
};

export default LaptopsComputersPage;
