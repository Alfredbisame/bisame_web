'use client';
import Goat from '@/app/components/Forms/Services/GeneralAgric/AnimalRearing/Goat/Goat';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GoatAnimalRearingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Goat />
    </PostServiceFormProvider>
  );
};

export default GoatAnimalRearingPage;