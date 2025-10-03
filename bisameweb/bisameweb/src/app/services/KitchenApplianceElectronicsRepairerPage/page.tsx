'use client';
import KitchenAppliance from '@/app/components/Forms/Services/Repairer/Electronics/KitchenAppliance/KitchenAppliance';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const KitchenApplianceElectronicsRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <KitchenAppliance />
    </PostServiceFormProvider>
  );
};

export default KitchenApplianceElectronicsRepairerPage;