'use client';
import EstateHouses from '@/app/components/Forms/Services/RealEstate/Construction/EstateHouses/EstateHouses';
import { PostServiceFormProvider } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const EstateHousesConstructionPage: React.FC = () => {
  return (
    <PostServiceFormProvider>
      <EstateHouses />
    </PostServiceFormProvider>
  );
};

export default EstateHousesConstructionPage;