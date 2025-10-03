'use client';
import Seamstress from '@/app/components/Forms/Services/DressMaking/Sewing/Seamstress(LadiesMen)/Seamstress';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SeamstressLadiesMenSewingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Seamstress />
    </PostServiceFormProvider>
  );
};

export default SeamstressLadiesMenSewingPage;