'use client';
import AirConditioning from '@/app/components/Forms/Services/Repairer/Electronics/AirConditioning/AirConditioning';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AirConditioningElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AirConditioning />
    </PostServiceFormProvider>
  );
};

export default AirConditioningElectronicsRepairerPage;