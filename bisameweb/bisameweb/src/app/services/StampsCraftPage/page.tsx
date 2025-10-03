'use client';
import Stamps from '@/app/components/Forms/Services/CraftSkills/Craft/Stamps/Stamps';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const StampsCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Stamps />
    </PostServiceFormProvider>
  );
};

export default StampsCraftPage;