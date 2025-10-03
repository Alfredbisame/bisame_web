'use client';
import DigitalScreenPrinting from '@/app/components/Forms/Services/CraftSkills/Craft/DigitalScreenPrinting/DigitalScreenPrinting';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DigitalScreenPrintingCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DigitalScreenPrinting />
    </PostServiceFormProvider>
  );
};

export default DigitalScreenPrintingCraftPage;