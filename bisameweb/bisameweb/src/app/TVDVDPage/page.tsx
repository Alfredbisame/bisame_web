import React from 'react';
import TVDVD from '@/app/components/Forms/TVDVD/TVDVD';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const TVDVDPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <TVDVD />
    </PostAdFormProvider>
  );
};

export default TVDVDPage;
