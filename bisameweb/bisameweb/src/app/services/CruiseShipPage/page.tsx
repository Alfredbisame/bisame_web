"use client";
import React from 'react';
import CruiseShip from '@/app/components/Forms/Services/Transportation/Passenger/CruiseShip/CruiseShip';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CruiseShipPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CruiseShip />
    </PostServiceFormProvider>
  );
};

export default CruiseShipPage;