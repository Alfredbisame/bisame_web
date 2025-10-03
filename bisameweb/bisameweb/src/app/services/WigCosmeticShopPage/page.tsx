'use client';
import Wig from '@/app/components/Forms/Services/Cosmetology/CosmeticShop/Wig/Wig';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WigCosmeticShopPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Wig />
    </PostServiceFormProvider>
  );
};

export default WigCosmeticShopPage;