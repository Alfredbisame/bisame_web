'use client';
import Snail from '@/app/components/Forms/Services/GeneralAgric/AnimalRearing/Snail/Snail';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SnailAnimalRearingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Snail />
    </PostServiceFormProvider>
  );
};

export default SnailAnimalRearingPage;