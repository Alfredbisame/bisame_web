'use client';
import GobeForm from '@/app/components/Forms/Services/Services/FoodJoints/Gobe/GobeForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GobeFoodJointsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GobeForm />
    </PostServiceFormProvider>
  );
};

export default GobeFoodJointsPage;