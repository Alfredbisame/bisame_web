'use client';
import InteriorDecorations from '@/app/components/Forms/Services/BuildingSkills/Finishing/InteriorDecorations/InteriorDecorations';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const InteriorDecorationsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <InteriorDecorations />
    </PostServiceFormProvider>
  );
};

export default InteriorDecorationsPage;