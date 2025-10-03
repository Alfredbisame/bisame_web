'use client';
import IronRodCementTiles from '@/app/components/Forms/Services/Manufacturing/BuildingMaterials/IronRodCementTiles/IronRodCementTiles';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const IronRodCementTilesBuildingMaterialsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <IronRodCementTiles />
    </PostServiceFormProvider>
  );
};

export default IronRodCementTilesBuildingMaterialsPage;