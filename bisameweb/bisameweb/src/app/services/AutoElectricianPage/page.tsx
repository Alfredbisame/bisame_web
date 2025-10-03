'use client';
import AutoElectrician from '@/app/components/Forms/Services/AutomotiveSkills/Electrician/AutoElectrician/AutoElectrician';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoElectricianPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoElectrician />
    </PostServiceFormProvider>
  );
};

export default AutoElectricianPage;
