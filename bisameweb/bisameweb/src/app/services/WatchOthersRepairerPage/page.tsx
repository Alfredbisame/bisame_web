'use client';
import Watch from '@/app/components/Forms/Services/Repairer/Others/Watch/Watch';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const WatchOthersRepairerPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Watch />
    </PostServiceFormProvider>
  );
};

export default WatchOthersRepairerPage;