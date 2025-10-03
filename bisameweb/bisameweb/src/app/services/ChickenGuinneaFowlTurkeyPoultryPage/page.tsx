'use client';
import ChickenGuinneaFowlTurkey from '@/app/components/Forms/Services/GeneralAgric/Poultry/ChickenGuinneaFowlTurkey/ChickenGuinneaFowlTurkey';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const ChickenGuinneaFowlTurkeyPoultryPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <ChickenGuinneaFowlTurkey />
    </PostServiceFormProvider>
  );
};

export default ChickenGuinneaFowlTurkeyPoultryPage;