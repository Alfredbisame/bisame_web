'use client';
import Cow from '@/app/components/Forms/Services/GeneralAgric/AnimalRearing/Cow/Cow';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CowAnimalRearingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Cow />
    </PostServiceFormProvider>
  );
};

export default CowAnimalRearingPage;