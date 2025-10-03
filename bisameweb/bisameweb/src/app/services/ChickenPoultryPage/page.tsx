'use client';
import Chicken from '@/app/components/Forms/Services/GeneralAgric/Poultry/Chicken/Chicken';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ChickenPoultryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Chicken />
    </PostServiceFormProvider>
  );
};

export default ChickenPoultryPage;