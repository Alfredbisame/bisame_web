"use client";
import React from 'react';
import MusicalInstruments from '@/app/components/Forms/Services/Trading/Shop/MusicalInstruments/MusicalInstruments';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MusicalInstrumentsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MusicalInstruments />
    </PostServiceFormProvider>
  );
};

export default MusicalInstrumentsPage;