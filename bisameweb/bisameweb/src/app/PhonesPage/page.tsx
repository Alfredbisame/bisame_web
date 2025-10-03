
import React from 'react';
import Phones from '@/app/components/Forms/Phones/Phones';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const PhonesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Phones />
    </PostAdFormProvider>
  );
};

export default PhonesPage;
