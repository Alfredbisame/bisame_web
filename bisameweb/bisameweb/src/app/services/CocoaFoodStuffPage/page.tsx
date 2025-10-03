'use client';
import Cocoa from '@/app/components/Forms/Services/GeneralAgric/FoodStuff/Cocoa/Cocoa';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const CocoaFoodStuffPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <Cocoa />
    </PostServiceFormProvider>
  );
};

export default CocoaFoodStuffPage;