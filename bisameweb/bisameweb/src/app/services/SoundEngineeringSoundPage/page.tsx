'use client';
import SoundEngineering from '@/app/components/Forms/Services/MultimediaSkills/Sound/SoundEngineering/SoundEngineering';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SoundEngineeringSoundPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SoundEngineering />
    </PostServiceFormProvider>
  );
};

export default SoundEngineeringSoundPage;