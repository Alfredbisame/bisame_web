'use client';
import Vulcanizing from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/Vulcanizing/Vulcanizing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const VulcanizingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Vulcanizing />
    </PostServiceFormProvider>
  );
};

export default VulcanizingPage;