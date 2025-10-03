'use client';
import Vegetables from '@/app/components/Forms/Services/GeneralAgric/FoodStuff/Vegetables/Vegetables';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const VegetablesFoodStuffPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Vegetables />
    </PostServiceFormProvider>
  );
};

export default VegetablesFoodStuffPage;