'use client';
import Perfume from '@/app/components/Forms/Services/Cosmetology/CosmeticShop/Perfume/Perfume';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PerfumeCosmeticShopPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Perfume />
    </PostServiceFormProvider>
  );
};

export default PerfumeCosmeticShopPage;