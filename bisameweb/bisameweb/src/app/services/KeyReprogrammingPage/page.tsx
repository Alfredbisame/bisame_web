'use client';
import KeyReprogramming from '@/app/components/Forms/Services/AutomotiveSkills/Electrician/KeyReprogramming/KeyReprogramming';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const KeyReprogrammingPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <KeyReprogramming />
    </PostServiceFormProvider>
  );
};

export default KeyReprogrammingPage;
