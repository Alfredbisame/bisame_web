"use client";
import React from 'react';
import OfficeEquipment from '@/app/components/Forms/Services/Trading/Shop/OfficeEquipment/OfficeEquipment';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const OfficeEquipmentPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <OfficeEquipment />
    </PostServiceFormProvider>
  );
};

export default OfficeEquipmentPage;