'use client';
import ShoeSlippersSandals from '@/app/components/Forms/Services/GeneralAgric/Others/ShoeSlippersSandals/ShoeSlippersSandals';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ShoeSlippersSandalsOthersPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ShoeSlippersSandals />
    </PostServiceFormProvider>
  );
};

export default ShoeSlippersSandalsOthersPage;