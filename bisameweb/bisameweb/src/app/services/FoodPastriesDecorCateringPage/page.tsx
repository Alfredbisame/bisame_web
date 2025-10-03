'use client';
import FoodPastriesDecorForm from '@/app/components/Forms/Services/Services/Catering/FoodPastriesDecor/FoodPastriesDecorForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FoodPastriesDecorCateringPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <FoodPastriesDecorForm />
    </PostServiceFormProvider>
  );
};

export default FoodPastriesDecorCateringPage;