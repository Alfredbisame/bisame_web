'use client';
import GuinneaFowl from '@/app/components/Forms/Services/GeneralAgric/Poultry/GuinneaFowl/GuinneaFowl';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const GuinneaFowlPoultryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <GuinneaFowl />
    </PostServiceFormProvider>
  );
};

export default GuinneaFowlPoultryPage;