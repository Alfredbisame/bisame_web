'use client';
import GoldSilverSmith from '@/app/components/Forms/Services/CraftSkills/Craft/GoldSilverSmith/GoldSilverSmith';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GoldSilverSmithCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GoldSilverSmith />
    </PostServiceFormProvider>
  );
};

export default GoldSilverSmithCraftPage;