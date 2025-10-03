'use client';
import ComputerLaptop from '@/app/components/Forms/Services/Repairer/Electronics/ComputerLaptop/ComputerLaptop';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ComputerLaptopElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ComputerLaptop />
    </PostServiceFormProvider>
  );
};

export default ComputerLaptopElectronicsRepairerPage;