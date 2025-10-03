'use client';
import Gate from '@/app/components/Forms/Services/BuildingSkills/Security/Gate/Gate';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GatePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Gate />
    </PostServiceFormProvider>
  );
};

export default GatePage;