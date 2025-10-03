'use client';
import Fencing from '@/app/components/Forms/Services/BuildingSkills/Security/Fencing/Fencing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FencingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Fencing />
    </PostServiceFormProvider>
  );
};

export default FencingPage;