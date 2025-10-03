import React from 'react';
import HeavyDuty from '../components/Forms/Services/AutomotiveSkills/Engine/HeavyDuty/HeavyDuty';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const HeavyDutyPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <HeavyDuty />
    </PostAdFormProvider>
  );
};

export default HeavyDutyPage;
