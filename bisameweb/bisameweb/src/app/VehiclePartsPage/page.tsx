import React from 'react';
import { VehiclePartsForm } from '../components/Forms/VehicleParts';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const VehiclePartsPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <VehiclePartsForm />
    </PostAdFormProvider>
  );
};

export default VehiclePartsPage;
