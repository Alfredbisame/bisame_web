'use client';
import InteriorDecor from '@/app/components/Forms/Services/Manufacturing/BuildingMaterials/InteriorDecor/InteriorDecor';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const InteriorDecorBuildingMaterialsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <InteriorDecor />
    </PostServiceFormProvider>
  );
};

export default InteriorDecorBuildingMaterialsPage;