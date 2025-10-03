'use client';
import Bag from '@/app/components/Forms/Services/GeneralAgric/Others/Bag/Bag';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BagOthersPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Bag />
    </PostServiceFormProvider>
  );
};

export default BagOthersPage;