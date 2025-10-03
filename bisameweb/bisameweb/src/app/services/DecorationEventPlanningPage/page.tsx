'use client';
import Decoration from '@/app/components/Forms/Services/Services/EventPlanning/Decoration/Decoration';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DecorationEventPlanningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Decoration />
    </PostServiceFormProvider>
  );
};

export default DecorationEventPlanningPage;