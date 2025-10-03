'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import ShoesFormHeader from './ShoesFormHeader';
import ShoesSpecificationFields from './ShoesSpecificationFields';
// import ShoesCheckboxSection from './ShoesCheckboxSection';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';
import { ShoesFormData } from './types';

const Shoes: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: ShoesFormData = {
    title: '',
    brand: '',
    type: '',
    gender: '',
    color: '',
    size: '',
    material: '',
    condition: '',
    exchange: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState<ShoesFormData>(initialFormData);

  const handleInputChange = (field: keyof ShoesFormData, value: string) => {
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
      console.log('Shoes form submitted:', formData);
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
    <div className="bg-[#e6f0f7] p-8 min-h-screen flex items-start justify-center">
      <div className="max-w-4xl w-full mx-auto bg-white rounded-lg p-6 space-y-6">
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          aria-label="Shoes product listing form"
        >
          <ShoesFormHeader onBack={handleBack} onClear={handleClear} />
          
          <ShoesSpecificationFields 
            formData={formData}
            onInputChange={handleInputChange}
          />
          
          {/* <ShoesCheckboxSection 
            formData={formData}
            onInputChange={handleInputChange}
          /> */}
          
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
              {isSubmitting ? 'Posting Listing...' : 'Post Shoes Listing'}
            </CarFormButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Shoes;
