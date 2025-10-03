'use client';
import Nursery from '@/app/components/Forms/Services/GeneralAgric/Others/Nursery/Nursery';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const NurseryOthersPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Nursery />
    </PostServiceFormProvider>
  );
};

export default NurseryOthersPage;