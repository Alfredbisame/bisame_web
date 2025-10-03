'use client';
import GasBurner from '@/app/components/Forms/Services/GeneralAgric/Others/GasBurner/GasBurner';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GasBurnerOthersPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GasBurner />
    </PostServiceFormProvider>
  );
};

export default GasBurnerOthersPage;