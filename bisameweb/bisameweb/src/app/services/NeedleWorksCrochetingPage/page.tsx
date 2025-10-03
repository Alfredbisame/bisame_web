'use client';
import NeedleWorks from '@/app/components/Forms/Services/DressMaking/Crocheting/NeedleWorks/NeedleWorks';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const NeedleWorksCrochetingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <NeedleWorks />
    </PostServiceFormProvider>
  );
};

export default NeedleWorksCrochetingPage;