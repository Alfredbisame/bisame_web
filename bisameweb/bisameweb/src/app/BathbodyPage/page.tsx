import React from 'react';
import BathBody from '../components/Forms/BathBody/BathBody';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const BathbodyPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <BathBody />
    </PostAdFormProvider>
  );
};

export default BathbodyPage;
