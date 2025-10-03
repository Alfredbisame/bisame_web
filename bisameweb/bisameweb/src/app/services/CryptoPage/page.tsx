'use client';
import Crypto from '@/app/components/Forms/Services/Services/FinancialServices/Crypto/Crypto';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CryptoFinancialServicesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Crypto />
    </PostServiceFormProvider>
  );
};

export default CryptoFinancialServicesPage;