import React from 'react';
import AutoMechanicHeavyDuty from '../components/Forms/Services/AutomotiveSkills/Engine/AutoMechanicHeavyDuty/AutoMechanicHeavyDuty';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const AutoMechanicHeavyPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <AutoMechanicHeavyDuty />
    </PostAdFormProvider>
  );
};

export default AutoMechanicHeavyPage;
