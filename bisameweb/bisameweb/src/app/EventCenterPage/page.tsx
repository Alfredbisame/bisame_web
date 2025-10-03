import React from 'react';
import EventCenters from '../components/Forms/EventCenters/EventCenters';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const EventCenterPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <EventCenters />
    </PostAdFormProvider>
  );
};

export default EventCenterPage;
