'use client';
import AutoMechanicSaloon from '@/app/components/Forms/Services/AutomotiveSkills/Engine/AutoMechanicSaloon/AutoMechanicSaloon';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AutoMechanicSaloonPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AutoMechanicSaloon />
    </PostServiceFormProvider>
  );
};

export default AutoMechanicSaloonPage;
