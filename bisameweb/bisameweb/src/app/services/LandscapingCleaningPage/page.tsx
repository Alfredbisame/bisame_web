'use client';
import LandscapingForm from '@/app/components/Forms/Services/Services/Cleaning/Landscaping/LandscapingForm';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LandscapingCleaningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <LandscapingForm />
    </PostServiceFormProvider>
  );
};

export default LandscapingCleaningPage;