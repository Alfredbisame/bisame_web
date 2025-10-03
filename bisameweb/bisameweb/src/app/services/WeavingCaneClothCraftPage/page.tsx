'use client';
import WeavingCaneCloth from '@/app/components/Forms/Services/CraftSkills/Craft/Weaving(CaneCloth)/WeavingCaneCloth';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WeavingCaneClothCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <WeavingCaneCloth />
    </PostServiceFormProvider>
  );
};

export default WeavingCaneClothCraftPage;