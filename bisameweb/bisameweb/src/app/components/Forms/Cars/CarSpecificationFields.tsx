import React from 'react';
import { ChevronRightIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { useCarMakes, useCarModels, useCarYears, useCarColors, useCarConditions, useCarTransmissions, useCarsData } from './hooks';
import CarLoadingSpinner from './CarLoadingSpinner';
import CarErrorMessage from './CarErrorMessage';

interface CarFormData {
  make: string;
  model: string;
  year: string;
  // trim: string; // Will be used in the future
  color: string;
  // interiorColor: string; // Will be used in the future
  condition: string;
  transmission: string;
  // keyFeatures: string; 
  // vin: string; // Will be used in the future
  mileage: string;
}

interface CarSpecificationFieldsProps {
  formData: CarFormData;
  onInputChange: (field: string, value: string) => void;
}

interface Specification {
 key: keyof CarFormData;
 label: string;
 required: boolean;
 type: 'select' | 'input' | 'multiselect';
 options?: string[];
 disabled: boolean;
}

const CarSpecificationFields: React.FC<CarSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  // Fetch API data
  const { isLoading, error } = useCarsData();
  const makes = useCarMakes();
  const models = useCarModels(formData.make);
  const years = useCarYears();
  const colors = useCarColors();
  const conditions = useCarConditions();
  const transmissions = useCarTransmissions();

  const specifications: Specification[] = [
    { 
      key: 'make', 
      label: 'Make', 
      required: true, 
      type: 'select',
      options: makes,
      disabled: isLoading 
    },
    { 
      key: 'model', 
      label: 'Model', 
      required: true, 
      type: 'select',
      options: formData.make ? models.map(m => m.category) : [],
      disabled: !formData.make || isLoading 
    },
    { 
      key: 'year', 
      label: 'Year of Manufacture', 
      required: true, 
      type: 'select',
      options: years,
      disabled: !formData.make || isLoading 
    },
    // { 
    //   key: 'trim', 
    //   label: 'Trim', 
    //   required: false, 
    //   type: 'select',
    //   options: carData.trims,
    //   disabled: !formData.make 
    // }, // Will be used in the future
    { 
      key: 'color', 
      label: 'Color', 
      required: true, 
      type: 'select',
      options: colors,
      disabled: !formData.make || isLoading 
    },
    // { 
    //   key: 'interiorColor', 
    //   label: 'Interior Color', 
    //   required: false, 
    //   type: 'select',
    //   options: carData.interiorColors,
    //   disabled: !formData.make 
    // }, // Will be used in the future
    { 
      key: 'condition', 
      label: 'Condition', 
      required: true, 
      type: 'select',
      options: conditions,
      disabled: !formData.make || isLoading 
    },
    { 
      key: 'transmission', 
      label: 'Transmission', 
      required: true, 
      type: 'select',
      options: transmissions,
      disabled: !formData.make || isLoading 
    },
    // { 
    //   key: 'keyFeatures', 
    //   label: 'Key Features', 
    //   required: false, 
    //   type: 'multiselect',
    //   options: carData.keyFeatures,
    //   disabled: !formData.make 
    // },
    // { 
    //   key: 'vin', 
    //   label: 'VIN Chassis Number', 
    //   required: false, 
    //   type: 'input',
    //   disabled: false 
    // }, // Will be used in the future
    { 
      key: 'mileage', 
      label: 'Mileage (km)', 
      required: true, 
      type: 'input',
      disabled: !formData.make || isLoading 
    },
  ];

  const handleSelectChange = (field: string, value: string) => {
    // Clear dependent fields when make changes
    if (field === 'make') {
      onInputChange('model', '');
      onInputChange('year', '');
      // onInputChange('trim', ''); // Will be used in the future
      onInputChange('color', '');
      // onInputChange('interiorColor', ''); // Will be used in the future
      onInputChange('condition', '');
      onInputChange('transmission', '');
      // onInputChange('keyFeatures', '');
      onInputChange('mileage', '');
    }
    onInputChange(field, value);
  };

  if (isLoading) {
    return <CarLoadingSpinner size="md" color="teal" />;
  }
  if (error) {
    return <CarErrorMessage message={error.error} />;
  }
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {specifications.map((spec) => {
        // if (spec.type === 'multiselect') {
        //   return renderMultiSelectField(spec);
        // }
        return (
          <div key={spec.key} className="relative">
            {spec.type === 'select' ? (
            <div
              className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
                spec.disabled
                  ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
                  : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
              }`}
            >
              <select
                id={spec.key}
                name={spec.key}
                value={formData[spec.key]}
                onChange={(e) => handleSelectChange(spec.key, e.target.value)}
                disabled={spec.disabled}
                className={`w-full bg-transparent focus:outline-none appearance-none ${
                  spec.disabled 
                    ? 'text-[#d7e1e9] cursor-not-allowed' 
                    : 'text-[#7ea3b8]'
                } ${
                  !formData[spec.key] ? 'text-[#7ea3b8]' : 'text-blue-700'
                }`}
                aria-required={spec.required}
              >
                <option value="" disabled className="text-[#7ea3b8]">
                  {spec.disabled && spec.key !== 'make' 
                    ? 'Select make first'
                    : `${spec.label}${spec.required ? '*' : ''}`
                  }
                </option>
                {spec.options?.map((option) => (
                  <option key={option} value={option} className="text-blue-700">
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDownIcon 
                className={`w-4 h-4 pointer-events-none ${
                  spec.disabled ? 'text-[#d7e1e9]' : 'text-[#7ea3b8]'
                }`} 
              />
            </div>
          ) : (
            <label
              htmlFor={spec.key}
              className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
                spec.disabled
                  ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
                  : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
              }`}
            >
              <input
                type="text"
                id={spec.key}
                name={spec.key}
                placeholder={`${spec.label}${spec.required ? '*' : ''}`}
                value={formData[spec.key]}
                onChange={(e) => onInputChange(spec.key, e.target.value)}
                disabled={spec.disabled}
                className={`w-full bg-transparent focus:outline-none ${
                  spec.disabled 
                    ? 'placeholder-[#d7e1e9] cursor-not-allowed' 
                    : 'placeholder-[#7ea3b8]'
                }`}
                aria-required={spec.required}
              />
              {spec.key !== 'mileage' && (
                <ChevronRightIcon 
                  className={`w-4 h-4 ${
                    spec.disabled ? 'text-[#d7e1e9]' : 'text-[#7ea3b8]'
                  }`} 
                />
              )}
            </label>
          )}
          </div>
        );
      })}
    </div>
  );
};

export default CarSpecificationFields;
