import React from 'react';
import AutoMechanicKiaSprinter from '../components/Forms/Services/AutomotiveSkills/Engine/AutoMechanicKiaSprinter/AutoMechanicKiaSprinter';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const AutoMechanicKiaPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <AutoMechanicKiaSprinter />
    </PostAdFormProvider>
  );
};

export default AutoMechanicKiaPage;
