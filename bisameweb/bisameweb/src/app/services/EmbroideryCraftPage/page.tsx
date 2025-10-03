'use client';
import Embroidery from '@/app/components/Forms/Services/CraftSkills/Craft/Embroidery/Embroidery';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const EmbroideryCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Embroidery />
    </PostServiceFormProvider>
  );
};

export default EmbroideryCraftPage;