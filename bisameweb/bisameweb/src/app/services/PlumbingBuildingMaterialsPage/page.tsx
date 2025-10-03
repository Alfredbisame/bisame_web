'use client';
import Plumbing from '@/app/components/Forms/Services/Manufacturing/BuildingMaterials/Plumbing/Plumbing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PlumbingBuildingMaterialsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Plumbing />
    </PostServiceFormProvider>
  );
};

export default PlumbingBuildingMaterialsPage;