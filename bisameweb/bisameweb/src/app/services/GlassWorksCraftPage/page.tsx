'use client';
import GlassWorks from '@/app/components/Forms/Services/CraftSkills/Craft/GlassWorks/GlassWorks';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GlassWorksCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GlassWorks />
    </PostServiceFormProvider>
  );
};

export default GlassWorksCraftPage;