'use client';
import KokoForm from '@/app/components/Forms/Services/Services/FoodJoints/Koko/KokoForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const KokoFoodJointsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <KokoForm />
    </PostServiceFormProvider>
  );
};

export default KokoFoodJointsPage;