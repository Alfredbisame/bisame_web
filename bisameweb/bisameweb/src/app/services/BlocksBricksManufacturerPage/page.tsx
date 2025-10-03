'use client';
import BlockManufacturer from '@/app/components/Forms/Services/BuildingSkills/Construction/BlockManufacturer/BlockManufacturer';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const BlockManufacturerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <BlockManufacturer />
    </PostServiceFormProvider>
  );
};

export default BlockManufacturerPage;