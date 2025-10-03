'use client';
import Smock from '@/app/components/Forms/Services/DressMaking/Crocheting/Smock (Fugu)/Smock';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SmockCrochetingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Smock />
    </PostServiceFormProvider>
  );
};

export default SmockCrochetingPage;