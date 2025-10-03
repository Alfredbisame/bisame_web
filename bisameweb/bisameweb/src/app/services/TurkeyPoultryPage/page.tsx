'use client';
import Turkey from '@/app/components/Forms/Services/GeneralAgric/Poultry/Turkey/Turkey';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TurkeyPoultryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Turkey />
    </PostServiceFormProvider>
  );
};

export default TurkeyPoultryPage;