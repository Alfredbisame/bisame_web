'use client';
import Men from '@/app/components/Forms/Services/Cosmetology/BeautyParlour/Men/Men';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MenBeautyParlourPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Men />
    </PostServiceFormProvider>
  );
};

export default MenBeautyParlourPage;