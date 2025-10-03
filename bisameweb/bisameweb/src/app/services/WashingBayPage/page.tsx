'use client';
import WashingBay from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/WashingBay/WashingBay';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WashingBayPage = () => {
  return (
    <PostServiceFormProvider>
      <WashingBay />
    </PostServiceFormProvider>
  );
};

export default WashingBayPage;