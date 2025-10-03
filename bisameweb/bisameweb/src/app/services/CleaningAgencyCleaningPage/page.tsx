'use client';
import CleaningAgencyForm from '@/app/components/Forms/Services/Services/Cleaning/CleaningAgency/CleaningAgencyForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CleaningAgencyCleaningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CleaningAgencyForm />
    </PostServiceFormProvider>
  );
};

export default CleaningAgencyCleaningPage;