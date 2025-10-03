'use client';
import DraughtManship from '@/app/components/Forms/Services/BuildingSkills/Construction/DraughtManship/DraughtManship';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const DraughtManshipPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <DraughtManship />
    </PostServiceFormProvider>
  );
};

export default DraughtManshipPage;