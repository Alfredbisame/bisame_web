'use client';
import MotorBikes from '@/app/components/Forms/Services/AutomotiveSkills/Engine/MotorBikes/MotorBikes';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MotorBikesEnginePage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MotorBikes />
    </PostServiceFormProvider>
  );
};

export default MotorBikesEnginePage;
