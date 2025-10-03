'use client';
import AutoMechanicHeavyDuty from '@/app/components/Forms/Services/AutomotiveSkills/Engine/AutoMechanicHeavyDuty/AutoMechanicHeavyDuty';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoMechanicHeavyDutyPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoMechanicHeavyDuty />
    </PostServiceFormProvider>
  );
};

export default AutoMechanicHeavyDutyPage;
