'use client';
import Gardening from '@/app/components/Forms/Services/BuildingSkills/Finishing/Gardening/Gardening';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GardeningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Gardening />
    </PostServiceFormProvider>
  );
};

export default GardeningPage;