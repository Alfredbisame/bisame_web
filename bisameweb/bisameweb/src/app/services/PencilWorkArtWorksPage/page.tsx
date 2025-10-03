'use client';
import PencilWork from '@/app/components/Forms/Services/CraftSkills/ArtWorks/PencilWork/PencilWork';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PencilWorkArtWorksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PencilWork />
    </PostServiceFormProvider>
  );
};

export default PencilWorkArtWorksPage;