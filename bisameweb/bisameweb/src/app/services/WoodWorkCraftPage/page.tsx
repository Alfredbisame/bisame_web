'use client';
import WoodWork from '@/app/components/Forms/Services/CraftSkills/Craft/WoodWork/WoodWork';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WoodWorkCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <WoodWork />
    </PostServiceFormProvider>
  );
};

export default WoodWorkCraftPage;