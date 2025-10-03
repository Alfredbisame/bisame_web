'use client';
import Paint from '@/app/components/Forms/Services/Manufacturing/BuildingMaterials/Paint/Paint';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PaintBuildingMaterialsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Paint />
    </PostServiceFormProvider>
  );
};

export default PaintBuildingMaterialsPage;