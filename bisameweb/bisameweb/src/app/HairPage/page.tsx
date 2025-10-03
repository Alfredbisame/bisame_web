import React from 'react';
import HairBeauty from '../components/Forms/HairBeauty/HairBeauty';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const HairPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <HairBeauty />
    </PostAdFormProvider>
  );
};

export default HairPage;
