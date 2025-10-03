'use client';
import Seamstress from '@/app/components/Forms/Services/DressMaking/Sewing/Seamstress(ladies)/Seamstress';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SeamstressLadiesSewingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Seamstress />
    </PostServiceFormProvider>
  );
};

export default SeamstressLadiesSewingPage;