'use client';
import AnimalFeed from '@/app/components/Forms/Services/GeneralAgric/Others/AnimalFeed/AnimalFeed';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const AnimalFeedOthersPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <AnimalFeed />
    </PostServiceFormProvider>
  );
};

export default AnimalFeedOthersPage;