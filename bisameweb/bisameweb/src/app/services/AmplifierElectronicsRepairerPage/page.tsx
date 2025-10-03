'use client';
import Amplifier from '@/app/components/Forms/Services/Repairer/Electronics/Amplifier/Amplifier';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AmplifierElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Amplifier />
    </PostServiceFormProvider>
  );
};

export default AmplifierElectronicsRepairerPage;