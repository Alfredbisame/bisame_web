'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import CarFormHeader from './CarFormHeader';
import CarSpecificationFields from './CarSpecificationFields';
import RegisteredCarSection from './RegisteredCarSection';
import AdditionalCarFields from './AdditionalCarFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields'
import CarFormButton from './CarFormButton';

const Cars: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    make: '',
    model: '',
    year: '',
    // trim: '', // Will be used in the future
    color: '',
    // interiorColor: '', // Will be used in the future
    condition: '',
    transmission: '',
    keyFeatures: '',
    // vin: '', // Will be used in the future
    mileage: '',
    registered: '',
    exchangePossible: '',
    // body: '', // Will be used in the future
    fuel: '',
    drivetrain: '',
    seats: '',
    cylinders: '',
    engineSize: '',
    // horsePower: '', // Will be used in the future
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState(initialFormData);

  const handleInputChange = (field: string, value: string | undefined) => {
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value || ''
      };
      
      // Clear additional fields when make changes (except exchangePossible which is always enabled)
      if (field === 'make') {
        return {
          ...newData,
          // exchangePossible: '',
          // body: '', // Will be used in the future
          fuel: '',
          drivetrain: '',
          seats: '',
          cylinders: '',
          engineSize: '',
          // horsePower: '' // Will be used in the future
        };
      }
      
      return newData;
    });
  };

  const handleBack = () => {
    router.back();
  };
  
  const handleClear = () => {
    // Clear form data directly - confirmation is handled by CarFormHeader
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
    <div className="bg-[#e9f0f6] min-h-screen flex justify-center items-start p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg p-6 max-w-4xl w-full space-y-6"
        aria-label="Car details form"
      >
        <CarFormHeader onBack={handleBack} onClear={handleClear} />
        
        <CarSpecificationFields 
          formData={formData}
          onInputChange={handleInputChange}
        />
        
        <RegisteredCarSection 
          value={formData.registered}
          onChange={(value) => handleInputChange('registered', value)}
        />
        
        <AdditionalCarFields 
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
            {isSubmitting ? 'Posting Listing...' : 'Post Car Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default Cars;