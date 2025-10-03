'use client';
import Masonry from '@/app/components/Forms/Services/BuildingSkills/Construction/Mansory/Masonry';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MansoryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Masonry />
    </PostServiceFormProvider>
  );
};

export default MansoryPage;