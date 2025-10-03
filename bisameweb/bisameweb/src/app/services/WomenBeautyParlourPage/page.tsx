'use client';
import Women from '@/app/components/Forms/Services/Cosmetology/BeautyParlour/Women/Women';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WomenBeautyParlourPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Women />
    </PostServiceFormProvider>
  );
};

export default WomenBeautyParlourPage;