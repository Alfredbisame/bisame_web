'use client';

import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface VehiclePartsSelectButtonProps {
  label: string;
  value?: string;
  onClick: () => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

const VehiclePartsSelectButton: React.FC<VehiclePartsSelectButtonProps> = ({
  label,
  value,
  onClick,
  disabled = false,
  required = false,
  className = ""
}) => {
  const displayText = value || `${label}${required ? '*' : ''}`;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        flex justify-between items-center w-full border rounded-md px-4 py-4 font-sans text-base transition-all duration-200
        ${disabled 
          ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed' 
          : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
        }
        ${className}
      `}
    >
      <span className={value ? 'text-blue-700' : 'text-[#7ea3b8]'}>
        {displayText}
      </span>
      <ChevronRightIcon 
        className={`w-4 h-4 ${disabled ? 'text-[#d7e1e9]' : 'text-[#7ea3b8]'}`} 
      />
    </button>
  );
};

export default VehiclePartsSelectButton;
