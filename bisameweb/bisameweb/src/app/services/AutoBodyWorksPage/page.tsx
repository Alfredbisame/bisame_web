'use client';
import AutoBodyWorks from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/AutoBodyWorks/AutoBodyWorks';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoBodyWorksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoBodyWorks />
    </PostServiceFormProvider>
  );
};

export default AutoBodyWorksPage;
