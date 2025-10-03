"use client";
import React from 'react';
import AirConditionInstallation from '@/app/components/Forms/Services/BuildingSkills/Finishing/AirConditionInstallation/AirConditionInstallation';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AirConditionInstallationPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AirConditionInstallation />
    </PostServiceFormProvider>
  );
};

export default AirConditionInstallationPage;