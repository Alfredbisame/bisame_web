'use client';
import Alteration from '@/app/components/Forms/Services/DressMaking/Sewing/Alteration(MenWomen)/Alteration';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AlterationMenWomenSewingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Alteration />
    </PostServiceFormProvider>
  );
};

export default AlterationMenWomenSewingPage;