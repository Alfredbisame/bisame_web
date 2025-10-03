'use client';
import SecurityAgency from '@/app/components/Forms/Services/BuildingSkills/Security/SecurityAgency/SecurityAgency';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SecurityAgencyPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SecurityAgency />
    </PostServiceFormProvider>
  );
};

export default SecurityAgencyPage;