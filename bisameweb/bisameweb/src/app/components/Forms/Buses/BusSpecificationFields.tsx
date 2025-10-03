'use client';

import React from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { BusFormData } from './BusFormTypes';
import { useBusData } from './useBusData';

interface BusSpecificationFieldsProps {
  formData: BusFormData;
  onInputChange: (field: string, value: string) => void;
}

const BusSpecificationFields: React.FC<BusSpecificationFieldsProps> = ({
  formData,
  onInputChange
}) => {
  const { data, loading, error } = useBusData();

  // Helper to get dropdown options
  const getOptions = (field: string) => {
    if (!data) return [];
    switch (field) {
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
      case 'drivetrain':
        return data.drivetrain.map((d) => ({ label: d.drivetrain, value: d.drivetrain }));
      case 'condition':
        return data.condition.map((c) => ({ label: c.condition, value: c.condition }));
      case 'exchangePossible':
        return data.exchange.map((e) => ({ label: e.exchange, value: e.exchange }));
      default:
        return [];
    }
  };

  // Dropdown fields
  const dropdownFields = [
    { key: 'make', label: 'Make*', required: true },
    { key: 'model', label: 'Model*', required: true },
    { key: 'year', label: 'Year of Manufacture*', required: true },
    { key: 'color', label: 'Color*', required: true },
    { key: 'transmission', label: 'Transmission*', required: true },
    { key: 'fuel', label: 'Fuel*', required: true },
    { key: 'drivetrain', label: 'Drivetrain', required: false },
    { key: 'condition', label: 'Condition*', required: true },
    { key: 'exchangePossible', label: 'Exchange Possible', required: false },
  ];

  // Text input fields
  const inputFields = [
    { key: 'seats', placeholder: 'Number of Seats', required: true  },
    { key: 'cylinders', placeholder: 'Number of Cylinders', required: true  },
    { key: 'engineSize', placeholder: 'Engine Size (cc)', required: true  },
    { key: 'mileage', placeholder: 'Mileage (km)', required: true },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Bus Specifications</h2>
      {loading && <div className="text-blue-500">Loading bus data...</div>}
      {error && <div className="text-red-500">{error}</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Dropdown Fields */}
        {dropdownFields.map((field) => {
          // For model dropdown, disable if no make is selected or no models available
          const isModelField = field.key === 'model';
          const isMakeField = field.key === 'make';
          const isExchangeField = field.key === 'exchangePossible';
          const modelOptions = isModelField ? getOptions('model') : [];
          let isDisabled = false;
          if (loading) {
            isDisabled = true;
          } else if (isMakeField || isExchangeField) {
            isDisabled = false;
          } else if (isModelField) {
            isDisabled = !formData.make || modelOptions.length === 0;
          } else {
            isDisabled = !formData.make;
          }
          return (
            <label
              key={field.key}
              htmlFor={field.key}
              className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5
                ${isDisabled ? 'bg-blue-50 text-blue-300 border-blue-100 cursor-not-allowed opacity-80 hover:border-blue-100 hover:bg-blue-50 hover:shadow-none hover:translate-y-0' : 'text-blue-700'}`}
            >
              <select
                id={field.key}
                name={field.key}
                value={formData[field.key as keyof BusFormData]}
                onChange={(e) => onInputChange(field.key, e.target.value)}
                required={field.required}
                className={`w-full bg-transparent focus:outline-none placeholder-[#7ea3b8] appearance-none pr-8
                  ${isDisabled ? 'bg-blue-50 text-blue-300 cursor-not-allowed' : ''}`}
                disabled={isDisabled}
              >
                <option value="">Select {field.label.replace('*', '')}</option>
                {(isModelField ? modelOptions : getOptions(field.key)).map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <ChevronDownIcon className={`w-4 h-4 absolute right-3 pointer-events-none ${isDisabled ? 'text-blue-100' : 'text-[#7ea3b8]'}`} />
            </label>
          );
        })}
        {/* Text Input Fields */}
        {inputFields.map((field) => (
          <input
            key={field.key}
            type="text"
            placeholder={field.placeholder + (field.required ? '*' : '')}
            value={formData[field.key as keyof BusFormData]}
            onChange={(e) => onInputChange(field.key, e.target.value)}
            required={field.required}
            className="border border-blue-300 rounded-md px-4 py-3 text-blue-700 text-base font-normal placeholder-[#7ea3b8] focus:outline-none bg-white hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          />
        ))}
      </div>
    </div>
  );
};

export default BusSpecificationFields;
