'use client';
import UnskilledLabour from '@/app/components/Forms/Services/BuildingSkills/Construction/UnskilledLabour/UnskilledLabour';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const UnskilledLabourPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <UnskilledLabour />
    </PostServiceFormProvider>
  );
};

export default UnskilledLabourPage;