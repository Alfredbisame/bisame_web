'use client';
import SugarCane from '@/app/components/Forms/Services/GeneralAgric/FoodStuff/SugarCane/SugarCane';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const SugarCaneFoodStuffPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <SugarCane />
    </PostServiceFormProvider>
  );
};

export default SugarCaneFoodStuffPage;