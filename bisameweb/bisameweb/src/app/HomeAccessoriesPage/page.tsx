import React from 'react';
import HomeAccessories from '../components/Forms/HomeAccessories/HomeAccessories';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const HomeAccessoriesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <HomeAccessories />
    </PostAdFormProvider>
  );
};

export default HomeAccessoriesPage;
