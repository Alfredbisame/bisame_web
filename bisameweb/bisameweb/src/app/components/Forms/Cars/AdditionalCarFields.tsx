import React from 'react';
import { ChevronRightIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { useCarExchangeOptions, useCarFuelTypes, useCarDrivetrains, useCarsData } from './hooks';
import CarLoadingSpinner from './CarLoadingSpinner';
import CarErrorMessage from './CarErrorMessage';

interface CarFormData {
  make: string; // checks if it's selected
  exchangePossible: string;
  // body: string; // Will be used in the future
  fuel: string;
  drivetrain: string;
  seats: string;
  cylinders: string;
  engineSize: string;
  // horsePower: string; // Will be used in the future
}

interface AdditionalCarFieldsProps {
  formData: CarFormData;
  onInputChange: (field: string, value: string) => void;
}

const AdditionalCarFields: React.FC<AdditionalCarFieldsProps> = ({ formData, onInputChange }) => {
  // Fetch API data
  const { isLoading, error } = useCarsData();
  const exchangeOptions = useCarExchangeOptions();
  const fuelTypes = useCarFuelTypes();
  const drivetrainTypes = useCarDrivetrains();

  // Static values for seats, cylinders, engine sizes
  const seatOptions = ['2', '4', '5', '6', '7', '8', '9+'];
  const cylinderOptions = ['3', '4', '5', '6', '8', '10', '12'];
  const engineSizes = ['1.0L', '1.2L', '1.4L', '1.6L', '1.8L', '2.0L', '2.4L', '2.5L', '3.0L', '3.5L', '4.0L', '5.0L', '6.0L+'];

  const additionalFields: { 
    key: keyof CarFormData; 
    label: string; 
    required: boolean; 
    type: 'select' | 'input';
    options?: string[];
    disabled: boolean;
  }[] = [
    { 
      key: 'exchangePossible', 
      label: 'Exchange Possible', 
      required: false, 
      type: 'select',
      options: exchangeOptions,
      disabled: isLoading // Always enabled unless loading
    },
    // { 
    //   key: 'body', 
    //   label: 'Body Type', 
    //   required: false, 
    //   type: 'select',
    //   options: additionalData.bodyTypes,
    //   disabled: !formData.make 
    // }, // Will be used in the future
    { 
      key: 'fuel', 
      label: 'Fuel Type', 
      required: false, 
      type: 'select',
      options: fuelTypes,
      disabled: !formData.make || isLoading 
    },
    { 
      key: 'drivetrain', 
      label: 'Drivetrain', 
      required: false, 
      type: 'select',
      options: drivetrainTypes,
      disabled: !formData.make || isLoading 
    },
    { 
      key: 'seats', 
      label: 'Number of Seats', 
      required: false, 
      type: 'select',
      options: seatOptions,
      disabled: !formData.make || isLoading 
    },
    { 
      key: 'cylinders', 
      label: 'Number of Cylinders', 
      required: false, 
      type: 'select',
      options: cylinderOptions,
      disabled: !formData.make || isLoading 
    },
    { 
      key: 'engineSize', 
      label: 'Engine Size', 
      required: false, 
      type: 'select',
      options: engineSizes,
      disabled: !formData.make || isLoading 
    },
    // { 
    //   key: 'horsePower', 
    //   label: 'Horse Power', 
    //   required: false, 
    //   type: 'select',
    //   options: additionalData.horsePowerRanges,
    //   disabled: !formData.make 
    // }, // Will be used in the future
  ];

  if (isLoading) {
    return <CarLoadingSpinner size="md" color="teal" />;
  }
  if (error) {
    return <CarErrorMessage message={error.error} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {additionalFields.map((field) => (
        <div key={field.key} className="relative">
          {field.type === 'select' ? (
            <div
              className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
                field.disabled
                  ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
                  : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
              }`}
            >
              <select
                id={field.key}
                name={field.key}
                value={formData[field.key]}
                onChange={(e) => onInputChange(field.key, e.target.value)}
                disabled={field.disabled}
                className={`w-full bg-transparent focus:outline-none appearance-none ${
                  field.disabled 
                    ? 'text-[#d7e1e9] cursor-not-allowed' 
                    : 'text-[#7ea3b8]'
                } ${
                  !formData[field.key] ? 'text-[#7ea3b8]' : 'text-blue-700'
                }`}
                aria-required={field.required}
              >
                <option value="" disabled className="text-[#7ea3b8]">
                  {field.disabled 
                    ? 'Select make first'
                    : `${field.label}${field.required ? '*' : ''}`
                  }
                </option>
                {field.options?.map((option) => (
                  <option key={option} value={option} className="text-blue-700">
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDownIcon 
                className={`w-4 h-4 pointer-events-none ${
                  field.disabled ? 'text-[#d7e1e9]' : 'text-[#7ea3b8]'
                }`} 
              />
            </div>
          ) : (
            <label
              htmlFor={field.key}
              className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
                field.disabled
                  ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
                  : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
              }`}
            >
              <input
                type="text"
                id={field.key}
                name={field.key}
                placeholder={`${field.label}${field.required ? '*' : ''}`}
                value={formData[field.key]}
                onChange={(e) => onInputChange(field.key, e.target.value)}
                disabled={field.disabled}
                className={`w-full bg-transparent focus:outline-none ${
                  field.disabled 
                    ? 'placeholder-[#d7e1e9] cursor-not-allowed' 
                    : 'placeholder-[#7ea3b8]'
                }`}
                aria-required={field.required}
              />
              <ChevronRightIcon 
                className={`w-4 h-4 ${
                  field.disabled ? 'text-[#d7e1e9]' : 'text-[#7ea3b8]'
                }`} 
              />
            </label>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdditionalCarFields;
