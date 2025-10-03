'use client';
import General from '@/app/components/Forms/Services/Cosmetology/CosmeticShop/General/General';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GeneralCosmeticShopPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <General />
    </PostServiceFormProvider>
  );
};

export default GeneralCosmeticShopPage;