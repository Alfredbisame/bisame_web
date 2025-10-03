'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import BusFormHeader from './BusFormHeader';
import BusSpecificationFields from './BusSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import { BusFormData } from './BusFormTypes';
import CarFormButton from '../Cars/CarFormButton';

const Bus: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: BusFormData = {
    make: '',
    model: '',
    year: '',
    color: '',
    transmission: '',
    fuel: '',
    drivetrain: '',
    seats: '',
    cylinders: '',
    engineSize: '',
    mileage: '',
    condition: '',
    exchangePossible: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };

  const [formData, setFormData] = useState<BusFormData>(initialFormData);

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
    // Clear form data directly - confirmation is handled by BusFormHeader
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
    <div className="bg-[#e9f1f8] min-h-screen flex items-start justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg p-8 max-w-4xl w-full space-y-8"
        aria-label="Car listing form"
      >
        <BusFormHeader onBack={handleBack} onClear={handleClear} />
        
        <BusSpecificationFields 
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
            {isSubmitting ? 'Posting Listing...' : 'Post Bus Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default Bus;
