'use client';
import HairBeautyProducts from '@/app/components/Forms/Services/Cosmetology/CosmeticShop/HairBeautyProducts/HairBeautyProducts';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const HairBeautyProductsCosmeticShopPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <HairBeautyProducts />
    </PostServiceFormProvider>
  );
};

export default HairBeautyProductsCosmeticShopPage;