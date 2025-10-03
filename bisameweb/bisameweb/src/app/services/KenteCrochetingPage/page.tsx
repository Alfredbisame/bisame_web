'use client';
import Kente from '@/app/components/Forms/Services/DressMaking/Crocheting/Kente/Kente';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const KenteCrochetingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Kente />
    </PostServiceFormProvider>
  );
};

export default KenteCrochetingPage;