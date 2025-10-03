'use client';
import HeavyDuty from '@/app/components/Forms/Services/AutomotiveSkills/Engine/HeavyDuty/HeavyDuty';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const HeavyDutyPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <HeavyDuty />
    </PostServiceFormProvider>
  );
};

export default HeavyDutyPage;
