'use client';
import Grasscutter from '@/app/components/Forms/Services/GeneralAgric/AnimalRearing/Grasscutter/Grasscutter';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GrasscutterAnimalRearingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Grasscutter />
    </PostServiceFormProvider>
  );
};

export default GrasscutterAnimalRearingPage;