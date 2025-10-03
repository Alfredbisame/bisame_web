'use client';
import AutoMechanicKiaSprinter from '@/app/components/Forms/Services/AutomotiveSkills/GeneralMaintenance/AutoMechanicKiaSprinter/AutoMechanicKiaSprinter';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoMechanicKiaSprinterPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoMechanicKiaSprinter />
    </PostServiceFormProvider>
  );
};

export default AutoMechanicKiaSprinterPage;