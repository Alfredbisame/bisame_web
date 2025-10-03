import React from 'react';
import WeddingWear from '../components/Forms/WeddingWear/WeddingWear';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const WeddingWearPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <WeddingWear />
    </PostAdFormProvider>
  );
};

export default WeddingWearPage;
