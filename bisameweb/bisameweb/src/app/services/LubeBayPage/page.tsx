'use client';
import LubeBay from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/LubeBay/LubeBay';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LubeBayPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <LubeBay />
    </PostServiceFormProvider>
  );
};

export default LubeBayPage;