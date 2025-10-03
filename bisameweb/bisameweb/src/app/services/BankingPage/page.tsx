'use client';
import Banking from '@/app/components/Forms/Services/Services/FinancialServices/Banking/Banking';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BankingFinancialServicesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Banking />
    </PostServiceFormProvider>
  );
};

export default BankingFinancialServicesPage;