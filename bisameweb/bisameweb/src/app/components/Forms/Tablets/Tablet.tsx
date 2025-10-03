'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import TabletFormHeader from './TabletFormHeader';
import TabletSpecificationFields from './TabletSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import CarFormButton from '../Cars/CarFormButton';
import { TabletFormData } from './types';

const Tablet: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: TabletFormData = {
    brand: '',
    model: '',
    condition: '',
    storageCapacity: '',
    screenSize: '',
    color: '',
    operatingSystem: '',
    ram: '',
    exchangePossible: '',
    displayType: '',
    resolution: '',
    sim: '',
    cardSlot: '',
    mainCamera: '',
    selfieCamera: '',
    battery: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };
  
  const [formData, setFormData] = useState<TabletFormData>(initialFormData);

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
    const requiredFields = ['brand', 'model', 'condition', 'storageCapacity', 'screenSize', 'color', 'operatingSystem', 'ram'];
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
      console.log('Tablet form submitted:', formData);
      
      // Here you would typically send the data to your API
      // const response = await fetch('/api/tablets/submit', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Handle success (redirect, show success message, etc.)
      alert('Tablet listing posted successfully!');
      setFormData(initialFormData);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error posting tablet listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-populate fields when model is selected
  useEffect(() => {
    // This effect can be used to auto-populate fields based on selected model
    // The TabletSpecificationFields component handles this internally
  }, [formData.model]);

  return (
    <div className="bg-[#e8f0f7] min-h-screen flex items-start justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl w-full max-w-[720px] p-6 md:p-8 space-y-4"
        aria-label="Tablet specification form"
      >
        <TabletFormHeader onBack={handleBack} onClear={handleClear} />
        
        <TabletSpecificationFields 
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
            {isSubmitting ? 'Posting Listing...' : 'Post Tablet Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default Tablet;
