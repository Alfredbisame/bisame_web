'use client';
import Watch from '@/app/components/Forms/Services/GeneralAgric/Others/Watch/Watch';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WatchOthersPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Watch />
    </PostServiceFormProvider>
  );
};

export default WatchOthersPage;