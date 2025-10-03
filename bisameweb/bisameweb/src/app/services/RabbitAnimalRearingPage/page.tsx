'use client';
import Rabbit from '@/app/components/Forms/Services/GeneralAgric/AnimalRearing/Rabbit/Rabbit';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const RabbitAnimalRearingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Rabbit />
    </PostServiceFormProvider>
  );
};

export default RabbitAnimalRearingPage;