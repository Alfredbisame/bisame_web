'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import FurnitureFormHeader from './FurnitureFormHeader';
import FurnitureSpecificationFields from './FurnitureSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';

const Furniture: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    title: '',
    brand: '',
    type: '',
    material: [],
    room: '',
    color: '',
    condition: '',
    placeOfUse: '',
    warranty: '',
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
      console.log('Furniture form submitted:', formData);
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
    <div className="bg-[#e6f0f7] font-sans min-h-screen flex items-start justify-center p-6">
      <div className="max-w-4xl w-full mt-6 bg-white rounded-lg p-6">
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          aria-label="Furniture listing form"
        >
          <FurnitureFormHeader onBack={handleBack} onClear={handleClear} />
          
          <FurnitureSpecificationFields 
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
              {isSubmitting ? 'Posting Listing...' : 'Post Furniture Listing'}
            </CarFormButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Furniture;
