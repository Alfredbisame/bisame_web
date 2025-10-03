'use client';
import FishFarming from '@/app/components/Forms/Services/GeneralAgric/AquaHorticulture/FishFarming/FishFarming';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FishFarmingAquaHorticulturePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <FishFarming />
    </PostServiceFormProvider>
  );
};

export default FishFarmingAquaHorticulturePage;