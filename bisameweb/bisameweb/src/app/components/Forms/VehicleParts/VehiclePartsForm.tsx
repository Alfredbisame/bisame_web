'use client';

import React, { useState, useEffect } from 'react';
import VehiclePartsTitleField from './VehiclePartsTitleField';
// import VehiclePartsSelectButton from './VehiclePartsSelectButton';
import CarFormButton from '../Cars/CarFormButton';
import {
  VehiclePartsFormData,
  // VehiclePartsSelectOption,
  VehiclePartsValidationErrors
} from './VehiclePartsFormTypes';
import {
  validateVehiclePartsForm,
  hasVehiclePartsFormErrors,
} from './VehiclePartsValidation';
import { useRouter } from 'next/navigation';
import VehiclePartsHeader from './VehiclePartsHeader';
import DescriptionField from '../LaptopComputers/DescriptionField';
import PricingSection from '../LaptopComputers/PricingSection';
import NegotiationOptions from '../LaptopComputers/NegotiationOptions';
import ContactFields from '../LaptopComputers/ContactFields';
import { useVehiclePartData } from './useVehiclePartData';
import VehiclePartsSelectFields from './VehiclePartsSelectFields';


const VehiclePartsForm: React.FC = () => {
  // Initial form data with all required and optional fields
  const initialFormData: VehiclePartsFormData = {
    title: '',
    type: '',
    subtype: '',
    make: '',
    model: '',
    condition: '',
    partNumber: '',
    compatibility: '',
    warranty: '',
    price: '',
    description: '',
    negotiation: '',
    phone: '',
    name: '',
  };

  const [formData, setFormData] = useState<VehiclePartsFormData>(initialFormData);
  const [, setErrors] = useState<VehiclePartsValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Set<keyof VehiclePartsFormData>>(new Set());
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [submitError, setSubmitError] = useState<string>('');

  const router = useRouter();
  const { data, error, isLoading } = useVehiclePartData();

  // Helper to get dropdown options from API data
  const getOptions = (field: keyof VehiclePartsFormData) => {
    if (!data) return [];
    switch (field) {
      case 'type':
        return data.types.map((t) => ({ label: t.type, value: t.type, subtypes: t.subtype }));
      case 'subtype': {
        if (!formData.type) return [];
        const selectedType = data.types.find((t) => t.type === formData.type);
        return selectedType && selectedType.subtype.length > 0
          ? selectedType.subtype.map((s) => ({ label: s.subtype, value: s.subtype }))
          : [];
      }
      case 'make':
        return data.make.map((m) => ({ label: m.make, value: m.make, models: m.model }));
      case 'model': {
        if (!formData.make) return [];
        const selectedMake = data.make.find((m) => m.make === formData.make);
        return selectedMake && selectedMake.model.length > 0
          ? selectedMake.model.map((mod) => ({ label: mod.model, value: mod.model }))
          : [];
      }
      case 'condition':
        return data.condition.map((c) => ({ label: c.condition, value: c.condition }));
      default:
        return [];
    }
  };

  const handleTitleChange = (value: string) => {
    setFormData(prev => ({ ...prev, title: value }));
    setTouched(prev => new Set(prev).add('title'));
    if (successMessage) setSuccessMessage('');
  };
  
  // const handleSelectClick = (field: keyof VehiclePartsFormData) => {
  //   console.log(`Opening selector for ${field}`);
  //   setTouched(prev => new Set(prev).add(field));
  //   if (successMessage) setSuccessMessage('');
  // };

  const handleInputChange = (field: keyof VehiclePartsFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
    setTouched(new Set());
    setSuccessMessage('');
    setSubmitError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    setSubmitError('');

    const allFields = Object.keys(formData) as (keyof VehiclePartsFormData)[];
    setTouched(new Set(allFields));

    const validationErrors = validateVehiclePartsForm(formData);
    setErrors(validationErrors);

    if (hasVehiclePartsFormErrors(validationErrors)) return;

    setIsSubmitting(true);

    try {
      console.log('Submitting vehicle parts form data:', formData);
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
      
      setSuccessMessage('Vehicle parts listing has been successfully submitted!');
      setTimeout(resetForm, 3000); // Reset after 3 seconds
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitError('Failed to submit vehicle parts listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (touched.size > 0) {
      const validationErrors = validateVehiclePartsForm(formData);
      setErrors(validationErrors);
    }
  }, [formData, touched]);


  const handleBack = () => {
    router.back();
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all form data? This action cannot be undone.')) {
      resetForm();
    }
  };

  return (
    <div className="bg-[#e9f0f6] min-h-screen flex justify-center items-start p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg p-6 max-w-4xl w-full space-y-6"
        aria-label="Vehicle Parts form"
      >
        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <div className="text-green-600 text-base">{successMessage}</div>
          </div>
        )}

        {/* Submit Error Message */}
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="text-red-600 text-base">{submitError}</div>
          </div>
        )}

        <VehiclePartsHeader onBack={handleBack} onClear={handleClear} />

        {/* Title Field */}
        <div>
          <VehiclePartsTitleField
            value={formData.title}
            onChange={handleTitleChange}
            maxLength={60}
            placeholder="Title*"
            required={true}
          />
        </div>

        {/* Modular Select Fields */}
        <VehiclePartsSelectFields
          formData={formData}
          onInputChange={handleInputChange}
          getOptions={getOptions}
          isLoading={isLoading}
          error={error}
        />

        <DescriptionField
          value={formData.description || ''}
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

        {/* Form Actions */}
        <div className="flex justify-end sm:flex-row gap-4 pt-6">
          <CarFormButton
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Posting Listing...' : 'Post Vehicle Part Listing'}
          </CarFormButton>
        </div>
      </form>
    </div>
  );
};

export default VehiclePartsForm;
