'use client';
import Biotech from '@/app/components/Forms/Services/BuildingSkills/Construction/Biotech/Biotech';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BiotechPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Biotech />
    </PostServiceFormProvider>
  );
};

export default BiotechPage;