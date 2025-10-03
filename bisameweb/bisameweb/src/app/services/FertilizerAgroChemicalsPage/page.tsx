'use client';
import Fertilizer from '@/app/components/Forms/Services/Manufacturing/AgroChemicals/Fertilizer/Fertilizer';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const FertilizerAgroChemicalsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Fertilizer />
    </PostServiceFormProvider>
  );
};

export default FertilizerAgroChemicalsPage;