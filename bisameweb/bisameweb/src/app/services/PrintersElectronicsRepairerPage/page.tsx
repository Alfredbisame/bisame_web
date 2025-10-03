'use client';
import Printers from '@/app/components/Forms/Services/Repairer/Electronics/Printers/Printers';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PrintersElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Printers />
    </PostServiceFormProvider>
  );
};

export default PrintersElectronicsRepairerPage;