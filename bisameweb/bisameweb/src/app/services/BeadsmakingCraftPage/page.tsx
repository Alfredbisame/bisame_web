'use client';
import Beadsmaking from '@/app/components/Forms/Services/CraftSkills/Craft/Beadsmaking/Beadsmaking';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BeadsmakingCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Beadsmaking />
    </PostServiceFormProvider>
  );
};

export default BeadsmakingCraftPage;