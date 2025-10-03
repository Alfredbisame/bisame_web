'use client';
import Glazier from '@/app/components/Forms/Services/BuildingSkills/Finishing/Glazier/Glazier';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GlazierPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Glazier />
    </PostServiceFormProvider>
  );
};

export default GlazierPage;