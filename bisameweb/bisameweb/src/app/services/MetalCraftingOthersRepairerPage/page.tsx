'use client';
import MetalCrafting from '@/app/components/Forms/Services/Repairer/Others/MetalCrafting/MetalCrafting';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MetalCraftingOthersRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <MetalCrafting />
    </PostServiceFormProvider>
  );
};

export default MetalCraftingOthersRepairerPage;