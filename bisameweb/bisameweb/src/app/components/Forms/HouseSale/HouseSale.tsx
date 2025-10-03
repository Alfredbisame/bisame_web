'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import HouseSaleFormHeader from './HouseSaleFormHeader';
import HouseSaleSpecificationFields from './HouseSaleSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';
import { HouseSaleFormData } from './types';

const HouseSale: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: HouseSaleFormData = {
    propertyAddress: '',
    estateName: '',
    propertyType: '',
    condition: '',
    bedrooms: '',
    bathrooms: '',
    toilets: '',
    furnishing: '',
    propertySize: '',
    facilities: [],
    parkingSpace: '',
    agentFee: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState<HouseSaleFormData>(initialFormData);

  const handleInputChange = (field: keyof HouseSaleFormData, value: any) => {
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
      console.log('House Sale form submitted:', formData);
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
    <div className="bg-[#e9f1f7] min-h-screen p-6">
      <div className="max-w-5xl mx-auto bg-[#e9f1f7] rounded-lg p-6 border border-transparent">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg p-6 space-y-6"
          aria-label="House sale details form"
        >
          <HouseSaleFormHeader onBack={handleBack} onClear={handleClear} />
          
          <HouseSaleSpecificationFields 
            formData={formData}
            onInputChange={handleInputChange}
          />
          
          <DescriptionField 
            value={formData.description || ''}
            onChange={(value) => handleInputChange('description', value)}
          />
          
          <PricingSection 
            price={formData.price || ''}
            onPriceChange={(value) => handleInputChange('price', value)}
          />
          
          <NegotiationOptions 
            value={formData.negotiation || ''}
            onChange={(value) => handleInputChange('negotiation', value)}
          />
          
          <ContactFields 
            phone={formData.phone || ''}
            name={formData.name || ''}
            onPhoneChange={(value) => handleInputChange('phone', value)}
            onNameChange={(value) => handleInputChange('name', value)}
          />

          <div className="flex justify-end pt-6 border-t border-[#7ea3b8]">
            <CarFormButton
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Posting Listing...' : 'Post House Sale Listing'}
            </CarFormButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HouseSale;
