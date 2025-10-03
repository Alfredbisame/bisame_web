'use client';
import Laundry from '@/app/components/Forms/Services/Services/Cleaning/Laundry/Laundry';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LaundryCleaningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Laundry />
    </PostServiceFormProvider>
  );
};

export default LaundryCleaningPage;