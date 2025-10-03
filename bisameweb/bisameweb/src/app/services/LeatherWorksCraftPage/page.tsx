'use client';
import LeatherWorks from '@/app/components/Forms/Services/CraftSkills/Craft/LeatherWorks/LeatherWorks';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LeatherWorksCraftPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <LeatherWorks />
    </PostServiceFormProvider>
  );
};

export default LeatherWorksCraftPage;