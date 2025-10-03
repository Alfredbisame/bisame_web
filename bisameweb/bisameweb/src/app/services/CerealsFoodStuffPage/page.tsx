'use client';
import Cereals from '@/app/components/Forms/Services/GeneralAgric/FoodStuff/Cereals/Cereals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CerealsFoodStuffPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Cereals />
    </PostServiceFormProvider>
  );
};

export default CerealsFoodStuffPage;