'use client';
import Ushering from '@/app/components/Forms/Services/Services/EventPlanning/Ushering/Ushering';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const UsheringEventPlanningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Ushering />
    </PostServiceFormProvider>
  );
};

export default UsheringEventPlanningPage;