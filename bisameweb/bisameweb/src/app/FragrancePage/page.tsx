import React from 'react';
import Fragrances from '../components/Forms/Fragrance/Fragrances';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const FragrancePage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Fragrances />
    </PostAdFormProvider>
  );
};

export default FragrancePage;
