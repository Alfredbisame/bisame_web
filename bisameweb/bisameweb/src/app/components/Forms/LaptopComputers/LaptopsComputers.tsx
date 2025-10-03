'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import SpecificationFields from './SpecificationFields';
import DescriptionField from './DescriptionField';
import PricingSection from './PricingSection';
import NegotiationOptions from './NegotiationOptions';
import ContactFields from './ContactFields';
import FormHeader from './FormHeader';
import FormButton from './FormButton';

const LaptopsComputers: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    type: '',
    brand: '',
    model: '',
    subtype: '',
    condition: '',
    processor: '',
    numberOfCores: '',
    ram: '',
    storageCapacity: '',
    storageType: '',
    displaySize: '',
    graphicsCard: '',
    graphicsCardMemory: '',
    operatingSystem: '',
    color: '',
    exchangePossible: '',
    description: '',
    price: '',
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
        console.log('Car form submitted:', formData);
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
    <div className="bg-gradient-to-br from-blue-50 to-orange-50 min-h-screen flex justify-center items-start py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white max-w-4xl w-full p-8 rounded-xl shadow-xl border border-blue-100 space-y-8"
        aria-label="Laptop and Computer listing form"
      >
        <FormHeader onBack={handleBack} onClear={handleClear} />
        
        <SpecificationFields 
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
          onPhoneChange={(value) => handleInputChange('phone', value || '')}
          onNameChange={(value) => handleInputChange('name', value || '')}
        />

        <div className="flex justify-end pt-6 border-t border-[#7ea3b8]">
          <FormButton
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Posting Listing...' : 'Post Computer Listing'}
          </FormButton>
        </div>
      </form>
    </div>
  );
};

export default LaptopsComputers;
