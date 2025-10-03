'use client';
import General from '@/app/components/Forms/Services/CraftSkills/ArtWorks/General/General';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GeneralArtWorksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <General />
    </PostServiceFormProvider>
  );
};

export default GeneralArtWorksPage;