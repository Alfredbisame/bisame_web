'use client';
import Bags from '@/app/components/Forms/Services/DressMaking/Crocheting/Bags/Bags';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BagsCrochetingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Bags />
    </PostServiceFormProvider>
  );
};

export default BagsCrochetingPage;