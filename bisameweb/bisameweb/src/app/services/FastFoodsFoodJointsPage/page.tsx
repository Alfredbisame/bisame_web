'use client';
import FastFoodsForm from '@/app/components/Forms/Services/Services/FoodJoints/FastFoods/FastFoodsForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FastFoodsFoodJointsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <FastFoodsForm />
    </PostServiceFormProvider>
  );
};

export default FastFoodsFoodJointsPage;