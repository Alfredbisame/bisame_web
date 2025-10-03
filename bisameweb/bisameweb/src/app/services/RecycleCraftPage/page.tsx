'use client';
import Recycle from '@/app/components/Forms/Services/CraftSkills/Craft/Recycle/Recycle';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const RecycleCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Recycle />
    </PostServiceFormProvider>
  );
};

export default RecycleCraftPage;