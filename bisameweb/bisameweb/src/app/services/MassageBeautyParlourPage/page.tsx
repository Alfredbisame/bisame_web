'use client';
import Massage from '@/app/components/Forms/Services/Cosmetology/BeautyParlour/Massage/Massage';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MassageBeautyParlourPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Massage />
    </PostServiceFormProvider>
  );
};

export default MassageBeautyParlourPage;