import React from 'react';
import Watches from '../components/Forms/Watches/Watches';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const WatchesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Watches />
    </PostAdFormProvider>
  );
};

export default WatchesPage;
