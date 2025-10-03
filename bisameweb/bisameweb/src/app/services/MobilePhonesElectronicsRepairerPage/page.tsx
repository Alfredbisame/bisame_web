'use client';
import MobilePhones from '@/app/components/Forms/Services/Repairer/Electronics/MobilePhones/MobilePhones';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MobilePhonesElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MobilePhones />
    </PostServiceFormProvider>
  );
};

export default MobilePhonesElectronicsRepairerPage;