'use client';
import Motor from '@/app/components/Forms/Services/Repairer/Rewinding/Motor/Motor';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MotorRewindingRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Motor />
    </PostServiceFormProvider>
  );
};

export default MotorRewindingRepairerPage;