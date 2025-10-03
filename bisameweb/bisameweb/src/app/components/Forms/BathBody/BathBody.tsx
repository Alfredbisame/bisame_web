'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import BathBodyFormHeader from './BathBodyFormHeader';
import BathBodySpecificationFields from './BathBodySpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';

const BathBody: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    title: '',
    brand: '',
    type: '',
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
    // Clear form data directly - confirmation is handled by BathBodyFormHeader
    setFormData(initialFormData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('Bath & Body form submitted:', formData);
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
    <div className="bg-[#f0f6fb] p-4 min-h-screen flex items-start justify-center">
      <div className="max-w-3xl w-full mx-auto bg-white rounded-lg p-4 space-y-4 border border-[#c3d0db]">
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          aria-label="Bath & body product listing form"
        >
          <BathBodyFormHeader onBack={handleBack} onClear={handleClear} />
          
          <BathBodySpecificationFields 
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
              {isSubmitting ? 'Posting Listing...' : 'Post Bath & Body Listing'}
            </CarFormButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BathBody;
