'use client';
import Fruits from '@/app/components/Forms/Services/GeneralAgric/FoodStuff/Fruits/Fruits';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FruitsFoodStuffPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Fruits />
    </PostServiceFormProvider>
  );
};

export default FruitsFoodStuffPage;