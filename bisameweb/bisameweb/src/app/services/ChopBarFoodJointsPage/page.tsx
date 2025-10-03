'use client';
import ChopBarForm from '@/app/components/Forms/Services/Services/FoodJoints/ChopBar/ChopBarForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ChopBarFoodJointsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ChopBarForm />
    </PostServiceFormProvider>
  );
};

export default ChopBarFoodJointsPage;