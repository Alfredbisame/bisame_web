
import React from 'react';
import SmartWatches from '@/app/components/Forms/SmartWatches/SmartWatches';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const SmartWatchesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <SmartWatches />
    </PostAdFormProvider>
  );
};

export default SmartWatchesPage;
