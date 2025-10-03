'use client';
import CabinetMaking from '@/app/components/Forms/Services/BuildingSkills/Carpentry/CabinetMaking/CabinetMaking';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CabinetMakingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CabinetMaking />
    </PostServiceFormProvider>
  );
};

export default CabinetMakingPage;