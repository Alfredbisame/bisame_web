'use client';
import LiveDrawing from '@/app/components/Forms/Services/CraftSkills/ArtWorks/LiveDrawing/LiveDrawing';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const LiveDrawingArtWorksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <LiveDrawing />
    </PostServiceFormProvider>
  );
};

export default LiveDrawingArtWorksPage;