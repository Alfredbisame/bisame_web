'use client';

import React from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { TruckFormData } from './TruckFormTypes';
import TruckTitleField from './TruckTitleField';
import { useTrucksData } from './useTrucksData';

interface TruckSpecificationFieldsProps {
  formData: TruckFormData;
  onInputChange: (field: string, value: string) => void;
}

const TruckSpecificationFields: React.FC<TruckSpecificationFieldsProps> = ({
  formData,
  onInputChange
}) => {
  const { data, error, isLoading } = useTrucksData();

  // Helper to get dropdown options from API data
  const getOptions = (field: string) => {
    if (!data) return [];
    switch (field) {
      case 'type':
        return data.types.map((t) => ({ label: t.type, value: t.type }));
      case 'make':
        return data.make.map((m) => ({ label: m.make, value: m.make }));
      case 'model': {
        if (!formData.make) return [];
        const selectedMake = data.make.find((m) => m.make === formData.make);
        return selectedMake ? selectedMake.model.map((mod) => ({ label: mod.model, value: mod.model })) : [];
      }
      case 'year':
        return data.year.map((y) => ({ label: y.year, value: y.year }));
      case 'color':
        return data.color.map((c) => ({ label: c.color, value: c.color }));
      case 'transmission':
        return data.transmission.map((t) => ({ label: t.transmission, value: t.transmission }));
      case 'fuel':
        return data.fuel.map((f) => ({ label: f.fuel, value: f.fuel }));
      case 'numberOfTires':
        return data.tires.map((t) => ({ label: t.tires, value: t.tires }));
      case 'condition':
        return data.condition.map((c) => ({ label: c.condition, value: c.condition }));
      default:
        return [];
    }
  };

  
  const specifications = [
    { key: 'type' as keyof TruckFormData, label: 'Type*', required: true, disabled: !formData.make, type: 'dropdown' },
    { key: 'make' as keyof TruckFormData, label: 'Make*', required: true, disabled: false, type: 'dropdown' },
    { key: 'model' as keyof TruckFormData, label: 'Model*', required: true, disabled: !formData.make, type: 'dropdown' },
    { key: 'year' as keyof TruckFormData, label: 'Year of Manufacture*', required: true, disabled: !formData.make, type: 'dropdown' },
    { key: 'color' as keyof TruckFormData, label: 'Color*', required: true, disabled: !formData.make, type: 'dropdown' },
    { key: 'transmission' as keyof TruckFormData, label: 'Transmission*', required: true, disabled: !formData.make, type: 'dropdown' },
    { key: 'fuel' as keyof TruckFormData, label: 'Fuel Type*', required: true, disabled: !formData.make, type: 'dropdown' },
    { key: 'numberOfTires' as keyof TruckFormData, label: 'Number of Tires*', required: true, disabled: !formData.make, type: 'dropdown' },
    { key: 'wheelBoltPattern' as keyof TruckFormData, label: 'Wheel Bolt Pattern*', required: true, disabled: false, type: 'input' },
    { key: 'condition' as keyof TruckFormData, label: 'Condition*', required: true, disabled: !formData.make, type: 'dropdown' },
  ];


  const inputFields = [
    // { key: 'length' as keyof TruckFormData, placeholder: 'Length (ft)' }, // Commented out for now
    { key: 'capacity' as keyof TruckFormData, placeholder: 'Capacity (t)', required: true },
    { key: 'cylinders' as keyof TruckFormData, placeholder: 'Number of Cylinders', required: true },
    { key: 'engineSize' as keyof TruckFormData, placeholder: 'Engine Size (cc)', required: true },
  ];
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Truck Specifications</h2>
      {/* Title Field at the top */}
      <TruckTitleField
        value={formData.title}
        onChange={(value) => onInputChange('title', value)}
      />
      {isLoading && <div className="text-blue-500">Loading truck data...</div>}
      {error && <div className="text-red-500">Error loading truck data</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Specification Fields with Select Behavior */}
        {specifications.map((spec) => (
          <label
            key={spec.key}
            htmlFor={spec.key}
            className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
              spec.disabled
                ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
                : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
            }`}
          >
            {spec.type === 'dropdown' ? (
              <select
                id={spec.key}
                name={spec.key}
                value={formData[spec.key]}
                onChange={(e) => onInputChange(spec.key, e.target.value)}
                disabled={spec.disabled || !data}
                required={true}
                className={`w-full bg-transparent focus:outline-none appearance-none pr-8 ${
                  spec.disabled || !data ? 'text-blue-300 cursor-not-allowed bg-blue-50' : 'text-blue-700'
                }`}
                aria-required={true}
              >
                <option value="">Select {spec.label.replace('*', '')}</option>
                {getOptions(spec.key).map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                id={spec.key}
                name={spec.key}
                placeholder={spec.label}
                value={formData[spec.key]}
                onChange={(e) => onInputChange(spec.key, e.target.value)}
                disabled={spec.disabled}
                required={true}
                className={`w-full bg-transparent focus:outline-none ${
                  spec.disabled
                    ? 'placeholder-[#d7e1e9] cursor-not-allowed'
                    : 'placeholder-[#7ea3b8]'
                }`}
                aria-required={true}
              />
            )}
            {spec.type === 'dropdown' ? (
              <ChevronDownIcon
                className={`w-4 h-4 ${
                  spec.disabled || !data ? 'text-[#d7e1e9]' : 'text-[#7ea3b8]'
                } absolute right-3 pointer-events-none`}
              />
            ) : null}
          </label>
        ))}
        {/* Input Fields (after main specs, before exchange) */}
        {inputFields.map((field) => (
          <input
            key={field.key}
            type="text"
            placeholder={field.placeholder}
            value={formData[field.key]}
            onChange={(e) => onInputChange(field.key, e.target.value)}
            required={true}
            className="border border-blue-300 rounded-md px-4 py-3 text-blue-700 text-base font-normal placeholder-[#7ea3b8] focus:outline-none bg-white hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          />
        ))}
        {/* Exchange Possible Field */}
        <label
          htmlFor="exchangePossible"
          className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
            !data
              ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
              : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
          } col-span-1 sm:col-span-2 max-w-xs`}
        >
          <select
            id="exchangePossible"
            name="exchangePossible"
            value={formData.exchangePossible}
            onChange={(e) => onInputChange('exchangePossible', e.target.value)}
            disabled={!data}
            required={true}
            className={`w-full bg-transparent focus:outline-none appearance-none pr-8 ${
              !data ? 'text-blue-300 cursor-not-allowed bg-blue-50' : 'text-blue-700'
            }`}
            aria-required={true}
          >
            <option value="">Select Exchange Possible</option>
            {data && data.exchange.map((option) => (
              <option key={option.exchange} value={option.exchange}>{option.exchange}</option>
            ))}
          </select>
          <ChevronDownIcon className={`w-4 h-4 ${!data ? 'text-[#d7e1e9]' : 'text-[#7ea3b8]'} absolute right-3 pointer-events-none`} />
        </label>
      </div>
    </div>
  );
};

export default TruckSpecificationFields;
