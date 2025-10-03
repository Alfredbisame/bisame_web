'use client';
import Plastics from '@/app/components/Forms/Services/Manufacturing/PlasticProducts/Plastics/Plastics';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const PlasticsPlasticProductsPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Plastics />
    </PostServiceFormProvider>
  );
};

export default PlasticsPlasticProductsPage;