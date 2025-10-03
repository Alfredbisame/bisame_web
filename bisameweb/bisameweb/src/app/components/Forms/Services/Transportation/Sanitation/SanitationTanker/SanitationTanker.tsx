'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SweetAlert } from '../../../../Cars/Alert/SweetAlert';
import SanitationTankerFormHeader from './SanitationTankerFormHeader';
import SanitationTankerSpecificationFields from './SanitationTankerSpecificationFields';
import DescriptionField from '@/app/components/Forms/LaptopComputers/DescriptionField';
import PricingSection from '@/app/components/Forms/LaptopComputers/PricingSection';
import NegotiationOptions from '@/app/components/Forms/LaptopComputers/NegotiationOptions';
import ContactFields from '@/app/components/Forms/LaptopComputers/ContactFields';
import CarFormButton from '@/app/components/Forms/Cars/CarFormButton';

const SanitationTanker: React.FC = () => {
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

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBack = () => {
    router.back();
  };
  
  const handleClear = async () => {
    try {
      const confirmed = await SweetAlert.confirmClearForm();
      if (confirmed) {
        setFormData(initialFormData);
        await SweetAlert.success(
          'Form Cleared!',
          'All sanitation tanker service form data has been successfully cleared.'
        );
      }
    } catch (error) {
      console.error('Error clearing form:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('Sanitation Tanker Service form submitted:', formData);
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
    <div className="bg-[#edf4f9] min-h-screen flex justify-center items-start p-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl w-full bg-white rounded-lg p-6 space-y-6"
        aria-label="Sanitation tanker service details form"
      >
        <SanitationTankerFormHeader onBack={handleBack} onClear={handleClear} />
        
        <SanitationTankerSpecificationFields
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
          onPhoneChange={(value) => handleInputChange('phone', value ?? '')}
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
            {isSubmitting ? 'Posting Service...' : 'Post Sanitation Tanker Service'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default SanitationTanker;
