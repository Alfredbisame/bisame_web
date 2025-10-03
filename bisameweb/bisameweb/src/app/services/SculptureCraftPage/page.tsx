'use client';
import Sculpture from '@/app/components/Forms/Services/CraftSkills/Craft/Sculpture/Sculpture';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SculptureCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Sculpture />
    </PostServiceFormProvider>
  );
};

export default SculptureCraftPage;