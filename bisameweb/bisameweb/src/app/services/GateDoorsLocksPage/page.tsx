"use client";
import React from 'react';
import GateDoorsLocks from '@/app/components/Forms/Services/Trading/BuildingMaterials/GateDoorsLocks/GateDoorsLocks';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GateDoorsLocksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GateDoorsLocks />
    </PostServiceFormProvider>
  );
};

export default GateDoorsLocksPage;