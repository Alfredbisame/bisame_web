'use client';
import Furniture from '@/app/components/Forms/Services/BuildingSkills/Carpentry/Furniture/Furniture';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FurniturePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Furniture />
    </PostServiceFormProvider>
  );
};

export default FurniturePage;