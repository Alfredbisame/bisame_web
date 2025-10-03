'use client';
import WashingBay from '@/app/components/Forms/Services/Services/Cleaning/WashingBay/WashingBay';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WashingBayCleaningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <WashingBay />
    </PostServiceFormProvider>
  );
};

export default WashingBayCleaningPage;