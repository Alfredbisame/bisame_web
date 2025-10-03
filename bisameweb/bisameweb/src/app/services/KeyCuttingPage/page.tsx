'use client';
import { FC } from 'react';
import KeyCutting from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/KeyCutting/KeyCutting';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const KeyCuttingPage: FC = () => {
  return (
    <PostServiceFormProvider>
      <KeyCutting />
    </PostServiceFormProvider>
  );
};

export default KeyCuttingPage;