import React from 'react';
import AutoMechanicSaloon from '../components/Forms/Services/AutomotiveSkills/Engine/AutoMechanicSaloon/AutoMechanicSaloon';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const AutoMechanicPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <AutoMechanicSaloon />
    </PostAdFormProvider>
  );
};

export default AutoMechanicPage;
