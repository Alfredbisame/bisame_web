'use client';
import Flower from '@/app/components/Forms/Services/GeneralAgric/AquaHorticulture/Flower/Flower';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FlowerAquaHorticulturePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Flower />
    </PostServiceFormProvider>
  );
};

export default FlowerAquaHorticulturePage;