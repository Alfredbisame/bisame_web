'use client';
import React, { useState } from 'react';
import OrganizationsFormHeader from './OrganizationsFormHeader';
import OrganizationsSpecificationFields from './OrganizationsSpecificationFields';
import DescriptionField from '@/app/components/Forms/LaptopComputers/DescriptionField';
import PricingSection from '@/app/components/Forms/LaptopComputers/PricingSection';
import NegotiationOptions from '@/app/components/Forms/LaptopComputers/NegotiationOptions';
import ContactFields from '@/app/components/Forms/LaptopComputers/ContactFields';
import CarFormButton from '@/app/components/Forms/Cars/CarFormButton';

const OrganizationsForm = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    serviceKeywords: [] as string[],
    description: '',
    price: '',
    negotiation: '',
    phone: '',
    name: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleClear = () => {
    setFormData({
      businessName: '',
      serviceKeywords: [] as string[],
      description: '',
      price: '',
      negotiation: '',
      phone: '',
      name: '',
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#edf4f9] min-h-screen flex justify-center items-start p-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl w-full bg-white rounded-lg p-6 space-y-6"
        aria-label="Organizations Listing Form"
      >
        <OrganizationsFormHeader onBack={() => console.log('Back')} onClear={handleClear} />

        <OrganizationsSpecificationFields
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
            disabled={isSubmitting}
            className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
          >
            {isSubmitting ? 'Posting...' : 'Post Organization Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default OrganizationsForm;
