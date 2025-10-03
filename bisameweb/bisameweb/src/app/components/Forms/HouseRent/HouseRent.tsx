'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import HouseRentFormHeader from './HouseRentFormHeader';
import HouseRentSpecificationFields from './HouseRentSpecificationFields';
import HouseRentPricingSection from './HouseRentPricingSection';
import DescriptionField from '../LaptopComputers/DescriptionField';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';

const HouseRent: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    propertyAddress: '',
    estateName: '',
    propertySize: '',
    propertyType: '',
    condition: '',
    furnishing: '',
    bedrooms: '',
    bathrooms: '',
    toilets: '',
    facilities: [],
    rentPrice: '',
    agencyFee: '',
    cautionFee: '',
    description: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState(initialFormData);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBack = () => {
    router.back();
  };
  
  const handleClear = () => {
    setFormData(initialFormData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('House Rent form submitted:', formData);
      // Handle form submission logic here
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Handle success (redirect, show success message, etc.)
    } catch (error) {
      console.error('Error submitting form:', error);
      // Handle error
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#e9f1f7] min-h-screen flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg w-full max-w-5xl p-6 md:p-8 space-y-6"
        aria-label="Property details form"
      >
        <HouseRentFormHeader onBack={handleBack} onClear={handleClear} />
        
        <HouseRentSpecificationFields 
          formData={formData}
          onInputChange={handleInputChange}
        />
        
        <HouseRentPricingSection 
          rentPrice={formData.rentPrice}
          agencyFee={formData.agencyFee}
          cautionFee={formData.cautionFee}
          onRentPriceChange={(value) => handleInputChange('rentPrice', value)}
          onAgencyFeeChange={(value) => handleInputChange('agencyFee', value)}
          onCautionFeeChange={(value) => handleInputChange('cautionFee', value)}
        />
        
        <DescriptionField 
          value={formData.description}
          onChange={(value) => handleInputChange('description', value)}
        />
        
        <NegotiationOptions 
          value={formData.negotiation}
          onChange={(value) => handleInputChange('negotiation', value)}
        />
        
        <ContactFields 
          phone={formData.phone}
          name={formData.name}
          onPhoneChange={(value) => handleInputChange('phone', value || '')}
          onNameChange={(value) => handleInputChange('name', value || '')}
        />

        <div className="flex justify-end pt-6 border-t border-[#7ea3b8]">
          <CarFormButton
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Posting Listing...' : 'Post House Rental Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default HouseRent;
