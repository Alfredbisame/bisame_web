'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import BagsFormHeader from './BagsFormHeader';
import BagsSpecificationFields from './BagsSpecificationFields';
// import BagsWarrantySection from './BagsWarrantySection';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';
import { BagsFormData } from './types';

const Bags: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: BagsFormData = {
    title: '',
    brand: '',
    gender: '',
    type: '',
    color: '',
    condition: '',
    exchange: '',
    exterior: '',
    lining: '',
    size: '',
    features: [],
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState<BagsFormData>(initialFormData);

  const handleInputChange = (field: keyof BagsFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBack = () => {
    router.back();
  };
  
  const handleClear = () => {
    // Clear form data directly - confirmation is handled by BagsFormHeader
    setFormData(initialFormData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('Bags form submitted:', formData);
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
        className="max-w-3xl w-full bg-white rounded-xl p-6 space-y-6"
        aria-label="Product form"
      >
        <BagsFormHeader onBack={handleBack} onClear={handleClear} />
        
        <BagsSpecificationFields 
          formData={formData}
          onInputChange={handleInputChange}
        />
        
        {/* <BagsWarrantySection 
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
            {isSubmitting ? 'Posting Listing...' : 'Post Bag Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default Bags;
