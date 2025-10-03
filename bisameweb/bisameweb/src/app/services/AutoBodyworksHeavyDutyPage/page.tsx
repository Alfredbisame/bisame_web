'use client';
import AutoBodyworksHeavyDuty from '../../components/Forms/Services/AutomotiveSkills/GeneralMaintenance/AutoBodyworksHeavyDuty/AutoBodyworksHeavyDuty';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoBodyworksHeavyDutyPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoBodyworksHeavyDuty />
    </PostServiceFormProvider>
  );
};

export default AutoBodyworksHeavyDutyPage;
