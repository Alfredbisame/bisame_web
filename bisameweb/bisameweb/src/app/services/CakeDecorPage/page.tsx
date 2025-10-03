'use client';
import CakeDecorForm from '@/app/components/Forms/Services/Services/Catering/CakeDecor/CakeDecorForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CakeDecorPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CakeDecorForm />
    </PostServiceFormProvider>
  );
};

export default CakeDecorPage;
