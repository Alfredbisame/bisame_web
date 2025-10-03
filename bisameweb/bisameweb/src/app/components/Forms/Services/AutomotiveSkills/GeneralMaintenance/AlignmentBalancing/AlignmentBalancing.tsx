'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import AlignmentBalancingFormHeader from './AlignmentBalancingFormHeader';
import AlignmentBalancingSpecificationFields from './AlignmentBalancingSpecificationFields';
import DescriptionField from '../../../../LaptopComputers/DescriptionField';
import PricingSection from '../../../../LaptopComputers/PricingSection';
import NegotiationOptions from '../../../../LaptopComputers/NegotiationOptions';
import ContactFields from '../../../../LaptopComputers/ContactFields';
import CarFormButton from '../../../../Cars/CarFormButton';

const AlignmentBalancing: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData = {
    businessName: '',
    serviceKeywords: [] as string[],
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState(initialFormData);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBack = () => {
    // Clear stored service data when going back
    localStorage.removeItem('selectedServiceData');
    router.back();
  };
  
  const handleClear = () => {
    // Clear form data directly - confirmation is handled by AlignmentBalancingFormHeader
    setFormData(initialFormData);
    // Clear stored service data when clearing form
    localStorage.removeItem('selectedServiceData');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('Alignment/Balancing Service form submitted:', formData);
      // Handle form submission logic here
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear stored service data after successful submission
      localStorage.removeItem('selectedServiceData');
      
      // Handle success (redirect, show success message, etc.)
    } catch (error) {
      console.error('Error submitting form:', error);
      // Handle error
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#edf4f9] min-h-screen flex justify-center items-start p-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl w-full bg-white rounded-lg p-6 space-y-6"
        aria-label="Alignment/balancing service details form"
      >
        <AlignmentBalancingFormHeader onBack={handleBack} onClear={handleClear} />
        
        <AlignmentBalancingSpecificationFields 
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
            {isSubmitting ? 'Posting Service...' : 'Post Alignment Service'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default AlignmentBalancing;
