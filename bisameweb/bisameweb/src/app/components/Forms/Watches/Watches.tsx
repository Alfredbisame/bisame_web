'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import WatchesFormHeader from './WatchesFormHeader';
import WatchesSpecificationFields from './WatchesSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';

const Watches: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    title: '',
    gender: '',
    brand: '',
    // movement: '',
    display: '',
    condition: '',
    // caseMaterial: '',
    caseColor: '',
    bandMaterial: '',
    // bandColor: '',
    // style: '',
    // features: '',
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
    if (window.confirm('Are you sure you want to clear all form data? This action cannot be undone.')) {
      setFormData(initialFormData);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('Watches form submitted:', formData);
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
    <div className="bg-[#e9f0f5] min-h-screen flex justify-center items-start p-6">
      <div className="bg-white rounded-lg w-full max-w-4xl p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg w-full p-6 space-y-6"
          aria-label="Watch details form"
        >
          <WatchesFormHeader onBack={handleBack} onClear={handleClear} />
          
          <WatchesSpecificationFields 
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
            <CarFormButton
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Posting Listing...' : 'Post Watch Listing'}
            </CarFormButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Watches;
