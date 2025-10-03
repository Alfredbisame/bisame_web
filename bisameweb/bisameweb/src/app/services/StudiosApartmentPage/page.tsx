"use client";
import React from 'react';
import StudiosApartment from '@/app/components/Forms/Services/Services/Lodging/StudiosApartment/StudiosApartment';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const StudiosApartmentPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <StudiosApartment />
    </PostServiceFormProvider>
  );
};

export default StudiosApartmentPage;