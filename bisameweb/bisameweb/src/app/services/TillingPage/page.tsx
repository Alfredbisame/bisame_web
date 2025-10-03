'use client';
import Tiling from '@/app/components/Forms/Services/BuildingSkills/Construction/Tilling/Tiling';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TillingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Tiling />
    </PostServiceFormProvider>
  );
};

export default TillingPage;