import React from 'react';
import Motorbikes from '../components/Forms/Motorbikes/Motorbikes';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const MotorbikesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <Motorbikes />
    </PostAdFormProvider>
  );
};

export default MotorbikesPage;
