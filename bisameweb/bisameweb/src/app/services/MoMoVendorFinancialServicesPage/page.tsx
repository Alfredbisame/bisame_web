'use client';
import MoMoVendor from '@/app/components/Forms/Services/Services/FinancialServices/MoMoVendor/MoMoVendor';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MoMoVendorFinancialServicesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MoMoVendor />
    </PostServiceFormProvider>
  );
};

export default MoMoVendorFinancialServicesPage;