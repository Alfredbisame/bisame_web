import React from 'react';
import KitchenAppliances from '../components/Forms/KitchenAppliances/KitchenAppliances';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const KitchenAppliancesPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <KitchenAppliances />
    </PostAdFormProvider>
  );
};

export default KitchenAppliancesPage;
