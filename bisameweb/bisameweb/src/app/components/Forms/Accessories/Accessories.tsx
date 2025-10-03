'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AccessoryFormHeader from './AccessoryFormHeader';
import AccessorySpecificationFields from './AccessorySpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';
import { PhoneAccessoryFormData } from './types';

const Accessories: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: PhoneAccessoryFormData = {
    title: '',
    brand: '',
    model: '',
    accessoryType: '',
    condition: '',
    color: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState(initialFormData);

  const handleInputChange = (field: keyof PhoneAccessoryFormData, value: string | undefined) => {
    setFormData(prev => ({
      ...prev,
      [field]: value || ''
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

  const validateForm = (): boolean => {
    const requiredFields: (keyof PhoneAccessoryFormData)[] = ['title', 'brand', 'accessoryType', 'condition'];
    return requiredFields.every(field => formData[field]?.trim());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      alert('Please fill in all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      console.log('Phone Accessory form submitted:', formData);
      
      // Here you would typically send the data to your API
      // const response = await fetch('/api/phoneaccessories/submit', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Handle success (redirect, show success message, etc.)
      alert('Phone Accessory listing posted successfully!');
      setFormData(initialFormData);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error posting phone accessory listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-populate fields when model is selected
  useEffect(() => {
    // This effect can be used to auto-populate fields based on selected model
    // The AccessorySpecificationFields component handles this internally
  }, [formData.model]);

  return (
    <div className="bg-[#f0f6fa] min-h-screen flex items-start justify-center p-6">
      <div className="max-w-4xl mx-auto bg-[#f0f6fa] rounded-lg p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl w-full p-6 md:p-8 space-y-4"
          aria-label="Accessory specification form"
        >
          <AccessoryFormHeader onBack={handleBack} onClear={handleClear} />
          
          <AccessorySpecificationFields 
            formData={formData}
            onInputChange={handleInputChange}
          />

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
              disabled={isSubmitting || !validateForm()}
            >
              {isSubmitting ? 'Posting Listing...' : 'Post Phone Accessory Listing'}
            </CarFormButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Accessories;
