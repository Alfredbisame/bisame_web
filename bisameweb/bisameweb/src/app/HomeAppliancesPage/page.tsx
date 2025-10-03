import React from 'react';
import HomeAppliances from '../components/Forms/HomeAppliances/HomeAppliances';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const HomeAppliancesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <HomeAppliances />
    </PostAdFormProvider>
  );
};

export default HomeAppliancesPage;
