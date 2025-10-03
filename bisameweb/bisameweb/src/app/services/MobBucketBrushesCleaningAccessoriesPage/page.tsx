'use client';
import MobBucketBrushes from '@/app/components/Forms/Services/Manufacturing/CleaningAccessories/MobBucketBrushes/MobBucketBrushes';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MobBucketBrushesCleaningAccessoriesPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MobBucketBrushes />
    </PostServiceFormProvider>
  );
};

export default MobBucketBrushesCleaningAccessoriesPage;