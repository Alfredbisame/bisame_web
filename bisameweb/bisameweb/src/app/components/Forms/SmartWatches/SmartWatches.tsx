'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SmartWatchFormHeader from './SmartWatchFormHeader';
import SmartWatchSpecificationFields from './SmartWatchSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';
import { SmartWatchFormData } from './types';

const SmartWatches: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: SmartWatchFormData = {
    title: '',
    brand: '',
    model: '',
    type: '',
    bandColor: '',
    bandMaterial: '',
    condition: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState<SmartWatchFormData>(initialFormData);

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

  const validateForm = (): boolean => {
    const requiredFields = ['title', 'brand', 'model', 'type', 'condition'];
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
      console.log('Smart Watch form submitted:', formData);
      
      // Here you would typically send the data to your API
      // const response = await fetch('/api/smartwatches/submit', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Handle success (redirect, show success message, etc.)
      alert('Smart Watch listing posted successfully!');
      setFormData(initialFormData);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error posting smart watch listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-populate fields when model is selected
  useEffect(() => {
    // This effect can be used to auto-populate fields based on selected model
    // The SmartWatchSpecificationFields component handles this internally
  }, [formData.model]);

  return (
    <div className="bg-[#f0f6fb] min-h-screen flex items-start justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg w-full max-w-4xl p-6 space-y-6"
        aria-label="Smart Watch details form"
      >
        <SmartWatchFormHeader onBack={handleBack} onClear={handleClear} />
        
        <SmartWatchSpecificationFields 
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
          onPhoneChange={(value) => handleInputChange('phone', value || '')}
          onNameChange={(value) => handleInputChange('name', value || '')}
        />

        <div className="flex justify-end pt-6 border-t border-[#7ea3b8]">
          <CarFormButton
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            disabled={isSubmitting || !validateForm()}
          >
            {isSubmitting ? 'Posting Listing...' : 'Post Smart Watch Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default SmartWatches;
