'use client';
import Speaker from '@/app/components/Forms/Services/Repairer/Rewinding/Speaker/Speaker';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SpeakerRewindingRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Speaker />
    </PostServiceFormProvider>
  );
};

export default SpeakerRewindingRepairerPage;