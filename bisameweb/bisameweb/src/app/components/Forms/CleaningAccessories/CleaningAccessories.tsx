'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import CleaningAccessoriesFormHeader from './CleaningAccessoriesFormHeader';
import CleaningAccessoriesSpecificationFields from './CleaningAccessoriesSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';

const CleaningAccessories: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    title: '',
    brand: '',
    type: '',
    form: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState(initialFormData);

  const handleInputChange = (field: string, value: string | undefined) => {
    setFormData(prev => ({
      ...prev,
      [field]: value || ''
    }));
  };

  const handleBack = () => {
    router.back();
  };
  
  const handleClear = () => {
    // Clear form data directly - confirmation is handled by CleaningAccessoriesFormHeader
    setFormData(initialFormData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('Cleaning Accessories form submitted:', formData);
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
    <div className="bg-[#e8f0f7] p-6 min-h-screen flex items-start justify-center">
      <div className="max-w-4xl w-full mx-auto bg-white rounded-lg p-6 space-y-4">
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          aria-label="Cleaning accessory listing form"
        >
          <CleaningAccessoriesFormHeader onBack={handleBack} onClear={handleClear} />
          
          <CleaningAccessoriesSpecificationFields 
            formData={formData}
            onInputChange={handleInputChange}
          />
          
          <DescriptionField 
            value={formData.description}
            onChange={(value) => handleInputChange('description', value)}
          />
          
          <PricingSection 
            price={formData.price}
            onPriceChange={(value) => handleInputChange('price', value)}
          />
          
          <NegotiationOptions 
            value={formData.negotiation}
            onChange={(value) => handleInputChange('negotiation', value)}
          />
          
          <ContactFields 
            phone={formData.phone}
            name={formData.name}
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
              {isSubmitting ? 'Posting Listing...' : 'Post Cleaning Accessory Listing'}
            </CarFormButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CleaningAccessories;
