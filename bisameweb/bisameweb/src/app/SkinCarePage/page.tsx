import React from 'react';
import SkinCare from '../components/Forms/SkinCare/SkinCare';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const SkinCarePage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <SkinCare />
    </PostAdFormProvider>
  );
};

export default SkinCarePage;
