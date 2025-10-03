'use client';
import AfricanPrintSkills from '@/app/components/Forms/Services/CraftSkills/Craft/AfricanPrintSkills/AfricanPrintSkills';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AfricanPrintSkillsCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AfricanPrintSkills />
    </PostServiceFormProvider>
  );
};

export default AfricanPrintSkillsCraftPage;