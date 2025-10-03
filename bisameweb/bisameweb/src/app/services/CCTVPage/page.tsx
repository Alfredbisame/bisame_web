'use client';
import CCTV from '@/app/components/Forms/Services/BuildingSkills/Security/CCTV/CCTV';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CCTVPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <CCTV />
    </PostServiceFormProvider>
  );
};

export default CCTVPage;