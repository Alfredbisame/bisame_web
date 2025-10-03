'use client';
import Roofing from '@/app/components/Forms/Services/BuildingSkills/Carpentry/Roofing/Roofing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const RoofingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Roofing />
    </PostServiceFormProvider>
  );
};

export default RoofingPage;