import React from 'react';
import MakeUp from '../components/Forms/MakeUp/MakeUp';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const MakeUpPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <MakeUp />
    </PostAdFormProvider>
  );
};

export default MakeUpPage;
