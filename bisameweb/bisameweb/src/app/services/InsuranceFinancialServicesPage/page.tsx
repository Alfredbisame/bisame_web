'use client';
import Insurance from '@/app/components/Forms/Services/Services/FinancialServices/Insurance/Insurance';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const InsuranceFinancialServicesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Insurance />
    </PostServiceFormProvider>
  );
};

export default InsuranceFinancialServicesPage;