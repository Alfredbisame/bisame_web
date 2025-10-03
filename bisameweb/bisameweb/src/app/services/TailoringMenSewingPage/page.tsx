'use client';
import Seamstress from '@/app/components/Forms/Services/DressMaking/Sewing/Tailoring(Men)/Seamstress';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TailoringMenSewingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Seamstress />
    </PostServiceFormProvider>
  );
};

export default TailoringMenSewingPage;