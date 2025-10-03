'use client';
import Electricals from '@/app/components/Forms/Services/Manufacturing/BuildingMaterials/Electricals/Electricals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ElectricalsBuildingMaterialsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Electricals />
    </PostServiceFormProvider>
  );
};

export default ElectricalsBuildingMaterialsPage;