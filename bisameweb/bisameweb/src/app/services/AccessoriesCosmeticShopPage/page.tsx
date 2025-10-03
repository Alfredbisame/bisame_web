'use client';
import Accessories from '@/app/components/Forms/Services/Cosmetology/CosmeticShop/Accessories/Accessories';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AccessoriesCosmeticShopPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Accessories />
    </PostServiceFormProvider>
  );
};

export default AccessoriesCosmeticShopPage;