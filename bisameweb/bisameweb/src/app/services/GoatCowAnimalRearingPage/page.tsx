'use client';
import GoatCow from '@/app/components/Forms/Services/GeneralAgric/AnimalRearing/GoatCow/GoatCow';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GoatCowAnimalRearingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GoatCow />
    </PostServiceFormProvider>
  );
};

export default GoatCowAnimalRearingPage;