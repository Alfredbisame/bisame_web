import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { LandRentalFormData } from './types';
import { useLandRentalData } from './useLandRentalData';

interface LandRentalSpecificationFieldsProps {
  formData: LandRentalFormData;
  onInputChange: (field: keyof LandRentalFormData, value: any) => void;
}

const LandRentalSpecificationFields: React.FC<LandRentalSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useLandRentalData();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [titleCount, setTitleCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTitleCount(formData.title?.length || 0);
  }, [formData.title]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleTitleChange = (value: string) => {
    if (value.length <= 60) {
      onInputChange('title', value);
      setTitleCount(value.length);
    }
  };

  const handleDropdownToggle = (field: string) => {
    setOpenDropdown(openDropdown === field ? null : field);
  };

  const handleOptionSelect = (field: keyof LandRentalFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  const renderDropdownField = (field: keyof LandRentalFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7ea0b6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-[#7ea0b6]' : 'text-[#7ea0b6]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-[#7ea0b6]'`} 
        />
      </button>
      {openDropdown === field && options.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleOptionSelect(field, option)}
              className="w-full px-4 py-2 text-left hover:bg-orange-50 hover:text-orange-700 transition-colors duration-150"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="border border-blue-200 rounded-md px-4 py-3 bg-blue-50 animate-pulse">
          <div className="h-6 bg-blue-200 rounded"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="border border-blue-200 rounded-md px-4 py-3 bg-blue-50 animate-pulse">
              <div className="h-6 bg-blue-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
        <p className="text-red-700">Error loading land rental data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No land rental data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const types = data?.types?.map(t => t.type) || [];
  const propertyUses = data?.used?.map(u => u.use) || [];

  return (
    <div ref={dropdownRef} className="space-y-6">
      {/* Title Field */}
      <div className="relative">
        <input
          type="text"
          maxLength={60}
          id="title"
          name="title"
          placeholder="Title*"
          value={formData.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7ea0b6] text-base placeholder-[#7ea0b6] focus:outline-none focus:ring-1 focus:ring-[#7ea0b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
          aria-describedby="title-counter"
        />
        <div
          id="title-counter"
          className="absolute top-1 right-3 text-xs text-[#7ea0b6] select-none"
        >
          {titleCount} / 60
        </div>
      </div>

      {/* First Grid Row - Type and Square Metres */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('type', 'Type', types, true)}
        <input
          type="text"
          name="squareMetres"
          id="squareMetres"
          placeholder="Square Metres (sqm)"
          value={formData.squareMetres || ''}
          onChange={(e) => onInputChange('squareMetres', e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7ea0b6] text-base placeholder-[#7ea0b6] focus:outline-none focus:ring-1 focus:ring-[#7ea0b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          style={{
            WebkitAppearance: 'none',
            MozAppearance: 'textfield'
          }}
        />
      </div>

      {/* Second Grid Row - Property Use */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('propertyUse', 'Property Use', propertyUses, false)}
        {/*
        <button
          type="button"
          onClick={() => {}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7ea0b6] text-base hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-haspopup="listbox"
          aria-expanded="false"
        >
          <input
            type="text"
            placeholder="Listing by"
            value={formData.listingBy}
            onChange={(e) => onInputChange('listingBy', e.target.value)}
            className="w-full bg-transparent placeholder-[#7ea0b6] focus:outline-none text-[#7ea0b6] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7ea0b6]" />
        </button>
        */}
      </div>

      {/* Third Grid Row - Rental Period */}
      {/*
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => {}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7ea0b6] text-base hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-haspopup="listbox"
          aria-expanded="false"
        >
          <input
            type="text"
            placeholder="Per month"
            value={formData.rentalPeriod}
            onChange={(e) => onInputChange('rentalPeriod', e.target.value)}
            className="w-full bg-transparent placeholder-[#7ea0b6] focus:outline-none text-[#7ea0b6] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7ea0b6]" />
        </button>
        <div></div>
      </div>
      */}
    </div>
  );
};

export default LandRentalSpecificationFields;
