'use client';
import Forestry from '@/app/components/Forms/Services/GeneralAgric/Others/Forestry/Forestry';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ForestryOthersPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Forestry />
    </PostServiceFormProvider>
  );
};

export default ForestryOthersPage;