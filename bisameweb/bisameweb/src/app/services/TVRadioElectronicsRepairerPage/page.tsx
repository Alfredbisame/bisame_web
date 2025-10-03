'use client';
import TVRadio from '@/app/components/Forms/Services/Repairer/Electronics/TVRadio/TVRadio';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TVRadioElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <TVRadio />
    </PostServiceFormProvider>
  );
};

export default TVRadioElectronicsRepairerPage;