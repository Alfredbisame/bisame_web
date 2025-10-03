'use client';
import Murals from '@/app/components/Forms/Services/CraftSkills/ArtWorks/Murals/Murals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MuralsArtWorksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Murals />
    </PostServiceFormProvider>
  );
};

export default MuralsArtWorksPage;