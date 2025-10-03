import React from 'react';
import AlignmentBalancing from '../components/Forms/Services/AutomotiveSkills/GeneralMaintenance/AlignmentBalancing/AlignmentBalancing';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const AlignmentPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <AlignmentBalancing />
    </PostAdFormProvider>
  );
};

export default AlignmentPage;
