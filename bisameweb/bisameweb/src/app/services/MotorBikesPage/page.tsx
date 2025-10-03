'use client';
import type React from 'react';
import MotorBikes from '@/app/components/Forms/Services/AutomotiveSkills/Electrician/MotorBikes/MotorBikes';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MotorBikespage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MotorBikes />
    </PostServiceFormProvider>
  );
};

export default MotorBikespage;
