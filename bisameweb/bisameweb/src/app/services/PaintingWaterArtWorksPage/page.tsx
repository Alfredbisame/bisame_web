'use client';
import PaintingWater from '@/app/components/Forms/Services/CraftSkills/ArtWorks/Painting(Water)/PaintingWater';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PaintingWaterArtWorksPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <PaintingWater />
    </PostServiceFormProvider>
  );
};

export default PaintingWaterArtWorksPage;