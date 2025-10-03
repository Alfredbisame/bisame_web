'use client';
import MetalAluniniumWorks from '@/app/components/Forms/Services/CraftSkills/Craft/MetalAluniniumWorks/MetalAluniniumWorks';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MetalAluniniumWorksCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MetalAluniniumWorks />
    </PostServiceFormProvider>
  );
};

export default MetalAluniniumWorksCraftPage;