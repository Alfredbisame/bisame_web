'use client';
import Tubers from '@/app/components/Forms/Services/GeneralAgric/FoodStuff/Tubers/Tubers';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TubersFoodStuffPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Tubers />
    </PostServiceFormProvider>
  );
};

export default TubersFoodStuffPage;