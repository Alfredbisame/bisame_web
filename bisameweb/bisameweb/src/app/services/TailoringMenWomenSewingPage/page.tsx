'use client';
import Tailoring from '@/app/components/Forms/Services/DressMaking/Sewing/Tailoring(MenWomen)/Tailoring';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const TailoringMenWomenSewingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Tailoring />
    </PostServiceFormProvider>
  );
};

export default TailoringMenWomenSewingPage;