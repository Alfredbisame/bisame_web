import React from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useMotorbikeData } from './useMotorbikeData';

interface MotorbikeFormData {
  make?: string;
  model?: string;
  year?: string;
  engineCapacity?: string;
  color?: string;
  condition?: string;
  type?: string;
  transmission?: string;
  cylinders?: string;
  gears?: string;
  fuelCapacity?: string;
  topSpeed?: string;
  mileage?: string;
  exchangePossible?: string;
}

interface MotorbikeSpecificationFieldsProps {
  formData: MotorbikeFormData;
  onInputChange: (field: string, value: string) => void;
}

const MotorbikeSpecificationFields: React.FC<MotorbikeSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, error, isLoading } = useMotorbikeData();

  // Helper to get dropdown options from API data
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
      case 'condition':
        return data.condition.map((c) => ({ label: c.condition, value: c.condition }));
      case 'type':
        return data.types.map((t) => ({ label: t.type, value: t.type }));
      case 'transmission':
        return data.transmission.map((t) => ({ label: t.transmission, value: t.transmission }));
      case 'exchangePossible':
        return data.exchange.map((e) => ({ label: e.exchange, value: e.exchange }));
      default:
        return [];
    }
  };

  // Dropdown fields
  const dropdownFields = [
    { key: 'make', label: 'Make*', required: true, disabled: false },
    { key: 'model', label: 'Model*', required: true, disabled: !formData.make },
    { key: 'year', label: 'Year of Manufacture*', required: true, disabled: !formData.make },
    { key: 'color', label: 'Color*', required: true, disabled: !formData.make },
    { key: 'condition', label: 'Condition*', required: true, disabled: !formData.make },
    { key: 'type', label: 'Type*', required: true, disabled: !formData.make },
    { key: 'transmission', label: 'Transmission*', required: true, disabled: !formData.make },
    { key: 'exchangePossible', label: 'Exchange Possible', required: false, disabled: !formData.make },
  ];

  // Text input fields
  const inputFields = [
    { key: 'engineCapacity', placeholder: 'Engine Capacity (cc)*', required: true },
    { key: 'cylinders', placeholder: 'Number of Cylinders', required: false },
    { key: 'gears', placeholder: 'Number of Gears', required: false },
    { key: 'fuelCapacity', placeholder: 'Fuel Capacity', required: false },
    { key: 'topSpeed', placeholder: 'Top Speed (km/h)', required: false },
    { key: 'mileage', placeholder: 'Mileage (km)', required: false },
  ];

  return (
    <>
      {isLoading && <div className="text-blue-500">Loading motorbike data...</div>}
      {error && <div className="text-red-500">{error.message}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Dropdown Fields */}
        {dropdownFields.map((field) => (
          <label
            key={field.key}
            htmlFor={field.key}
            className={`relative border rounded-md text-base font-normal px-5 py-4 flex items-center justify-between transition-all duration-200 ${
              field.disabled || !data
                ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
                : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
            }`}
          >
            <select
              id={field.key}
              name={field.key}
              value={formData[field.key as keyof MotorbikeFormData] || ''}
              onChange={(e) => onInputChange(field.key, e.target.value)}
              disabled={field.disabled || !data}
              required={field.required}
              className={`w-full bg-transparent focus:outline-none appearance-none pr-8 ${
                field.disabled || !data ? 'text-blue-300 cursor-not-allowed bg-blue-50' : 'text-blue-700'
              }`}
              aria-required={field.required}
            >
              <option value="">Select {field.label.replace('*', '')}</option>
              {getOptions(field.key).map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <ChevronDownIcon 
              className={`w-4 h-4 ${field.disabled || !data ? 'text-[#e1e9f0]' : 'text-[#a3b7c1]'} absolute right-3 pointer-events-none`} 
            />
          </label>
        ))}
        {/* Text Input Fields */}
        {inputFields.map((field) => (
          <input
            key={field.key}
            type="text"
            placeholder={field.placeholder}
            value={formData[field.key as keyof MotorbikeFormData] || ''}
            onChange={(e) => onInputChange(field.key, e.target.value)}
            required={field.required}
            className="border border-blue-300 rounded-md px-5 py-4 text-blue-700 text-base font-normal placeholder-[#5f7d8a] focus:outline-none bg-white hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          />
        ))}
      </div>
    </>
  );
};

export default MotorbikeSpecificationFields;
