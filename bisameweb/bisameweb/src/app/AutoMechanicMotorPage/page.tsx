import React from 'react';
import MotorBikes from '../components/Forms/Services/AutomotiveSkills/Engine/MotorBikes/MotorBikes';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const AutoMechanicMotorPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <MotorBikes />
    </PostAdFormProvider>
  );
};

export default AutoMechanicMotorPage;
