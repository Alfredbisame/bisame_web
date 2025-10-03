
import React from 'react';
import Tablet from '@/app/components/Forms/Tablets/Tablet';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const TabletPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Tablet />
    </PostAdFormProvider>
  );
};

export default TabletPage;
