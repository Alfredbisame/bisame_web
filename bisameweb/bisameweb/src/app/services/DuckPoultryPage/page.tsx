'use client';
import Duck from '@/app/components/Forms/Services/GeneralAgric/Poultry/Duck/Duck';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DuckPoultryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Duck />
    </PostServiceFormProvider>
  );
};

export default DuckPoultryPage;