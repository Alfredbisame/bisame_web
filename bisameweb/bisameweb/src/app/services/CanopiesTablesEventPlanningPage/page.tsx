'use client';
import CanopiesTables from '@/app/components/Forms/Services/Services/EventPlanning/CanopiesTables/CanopiesTables';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CanopiesTablesEventPlanningPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CanopiesTables />
    </PostServiceFormProvider>
  );
};

export default CanopiesTablesEventPlanningPage;