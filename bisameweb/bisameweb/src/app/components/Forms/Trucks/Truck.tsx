'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import TruckFormHeader from './TruckFormHeader';
import TruckTitleField from './TruckTitleField';
import TruckSpecificationFields from './TruckSpecificationFields';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import { TruckFormData } from './TruckFormTypes';
import CarFormButton from '../Cars/CarFormButton';

const Truck: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const initialFormData: TruckFormData = {
    title: '',
    type: '',
    make: '',
    model: '',
    year: '',
    color: '',
    transmission: '',
    numberOfTires: '',
    // length: '', // Commented out for now
    capacity: '',
    wheelBoltPattern: '',
    condition: '',
    cylinders: '',
    engineSize: '',
    fuel: '',
    exchangePossible: '',
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: ''
  };

  const [formData, setFormData] = useState<TruckFormData>(initialFormData);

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
      console.log('Truck form submitted:', formData);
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
    <div className="bg-[#e9f0f7] min-h-screen flex items-start justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg w-full max-w-4xl p-6 space-y-4 border border-transparent"
        style={{ borderColor: 'rgba(0,0,0,0.1)' }}
        aria-label="Truck listing form"
      >
        <TruckFormHeader onBack={handleBack} onClear={handleClear} />
        
        
        <TruckSpecificationFields 
          formData={formData}
          onInputChange={handleInputChange}
        />
        
        {/* <TruckTitleField 
          value={formData.title}
          onChange={(value) => handleInputChange('title', value)}
        />  */}
        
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
            {isSubmitting ? 'Posting Listing...' : 'Post Truck Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default Truck;
