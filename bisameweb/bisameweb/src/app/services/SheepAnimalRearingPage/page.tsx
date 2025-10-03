'use client';
import Sheep from '@/app/components/Forms/Services/GeneralAgric/AnimalRearing/Sheep/Sheep';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SheepAnimalRearingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Sheep />
    </PostServiceFormProvider>
  );
};

export default SheepAnimalRearingPage;