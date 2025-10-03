import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { HouseSaleFormData } from './types';
import { useHouseSaleData } from './useHouseSaleData';

interface HouseSaleSpecificationFieldsProps {
  formData: HouseSaleFormData;
  onInputChange: (field: keyof HouseSaleFormData, value: any) => void;
}

const HouseSaleSpecificationFields: React.FC<HouseSaleSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useHouseSaleData();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [propertyAddressCount, setPropertyAddressCount] = useState(0);
  const [estateNameCount, setEstateNameCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPropertyAddressCount(formData.propertyAddress?.length || 0);
  }, [formData.propertyAddress]);

  useEffect(() => {
    setEstateNameCount(formData.estateName?.length || 0);
  }, [formData.estateName]);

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

  const handlePropertyAddressChange = (value: string) => {
    if (value.length <= 50) {
      onInputChange('propertyAddress', value);
      setPropertyAddressCount(value.length);
    }
  };

  const handleEstateNameChange = (value: string) => {
    if (value.length <= 60) {
      onInputChange('estateName', value);
      setEstateNameCount(value.length);
    }
  };

  const handleDropdownToggle = (field: string) => {
    setOpenDropdown(openDropdown === field ? null : field);
  };

  const handleOptionSelect = (field: keyof HouseSaleFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  // Multi-select for facilities
  const handleFacilityToggle = (facility: string) => {
    const current = formData.facilities || [];
    if (current.includes(facility)) {
      onInputChange('facilities', current.filter((f: string) => f !== facility));
    } else {
      onInputChange('facilities', [...current, facility]);
    }
  };

  const renderDropdownField = (field: keyof HouseSaleFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7ea1b6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-[#7ea1b6]' : 'text-[#7ea1b6]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-[#7ea1b6]'`} 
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="border border-blue-200 rounded-md px-4 py-3 bg-blue-50 animate-pulse">
            <div className="h-6 bg-blue-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
        <p className="text-red-700">Error loading house sale data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No house sale data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const propertyTypes = data?.types?.map(t => t.type) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const furnishings = data?.furnished?.map(f => f.furnished) || [];
  const numbers = data?.number?.map(n => n.number) || [];
  const facilities = data?.facili?.map(f => f.name) || [];

  return (
    <div ref={dropdownRef} className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
      {/* Property Address */}
      <div className="relative">
        <input
          type="text"
          maxLength={50}
          id="property-address"
          name="property-address"
          placeholder="Property Address*"
          value={formData.propertyAddress || ''}
          onChange={(e) => handlePropertyAddressChange(e.target.value)}
          className="w-full rounded-md border border-blue-300 bg-white py-3 px-4 text-[#7ea1b6] placeholder-[#7ea1b6] text-base focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />
        <div className="absolute top-1 right-2 text-xs text-[#7ea1b6] select-none">
          {propertyAddressCount} / 50
        </div>
      </div>

      {/* Estate Name */}
      <div className="relative">
        <input
          type="text"
          maxLength={60}
          id="estate-name"
          name="estate-name"
          placeholder="Estate Name"
          value={formData.estateName || ''}
          onChange={(e) => handleEstateNameChange(e.target.value)}
          className="w-full rounded-md border border-blue-300 bg-white py-3 px-4 text-[#7ea1b6] placeholder-[#7ea1b6] text-base focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />
        <div className="absolute top-1 right-2 text-xs text-[#7ea1b6] select-none">
          {estateNameCount} / 60
        </div>
      </div>

      {/* Dropdown Fields */}
      {renderDropdownField('propertyType', 'Property Type', propertyTypes, true)}
      {renderDropdownField('condition', 'Condition', conditions, true)}
      {renderDropdownField('bedrooms', 'Bedrooms', numbers, true)}
      {renderDropdownField('bathrooms', 'Bathrooms', numbers, true)}
      {renderDropdownField('toilets', 'Toilets', numbers, false)}
      {renderDropdownField('furnishing', 'Furnishing', furnishings, true)}
      {/* Facilities: multi-select checkboxes dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => handleDropdownToggle('facilities')}
          className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7ea1b6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer min-h-[48px]`}
          aria-label="Select Facilities"
          style={{ minHeight: '48px' }}
        >
          <span className="flex flex-nowrap gap-1 items-center max-w-full overflow-hidden">
            {formData.facilities && formData.facilities.length > 0 ? (
              <>
                {formData.facilities.slice(0, 2).map((facility, idx) => (
                  <span
                    key={facility}
                    className="flex items-center bg-orange-100 text-orange-700 border border-orange-300 rounded-full px-2 py-0.5 text-xs mr-1 whitespace-nowrap max-w-[90px] overflow-hidden text-ellipsis"
                    style={{ maxWidth: '90px' }}
                  >
                    <span className="truncate">{facility}</span>
                    <span
                      onClick={e => { e.stopPropagation(); handleFacilityToggle(facility); }}
                      className="ml-1 text-orange-500 hover:text-orange-700 cursor-pointer flex items-center"
                      tabIndex={0}
                      aria-label={`Remove ${facility}`}
                      role="button"
                      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleFacilityToggle(facility); } }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </span>
                  </span>
                ))}
                {formData.facilities.length > 2 && (
                  <span className="text-xs text-[#7ea1b6] whitespace-nowrap">+{formData.facilities.length - 2} more</span>
                )}
              </>
            ) : (
              <span className="text-[#7ea1b6]">Facilities</span>
            )}
          </span>
          <ChevronDownIcon 
            className={`w-4 h-4 transition-transform ${openDropdown === 'facilities' ? 'rotate-180' : ''} text-[#7ea1b6]'`} 
          />
        </button>
        {openDropdown === 'facilities' && facilities.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
            {facilities.map((facility, idx) => (
              <label key={facility} className="flex items-center px-4 py-2 hover:bg-orange-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.facilities && formData.facilities.includes(facility)}
                  onChange={() => handleFacilityToggle(facility)}
                  className="mr-2 accent-orange-500"
                />
                <span className="text-[#7ea1b6]">{facility}</span>
              </label>
            ))}
          </div>
        )}
      </div>
      {/* Property Size */}
      <div className="relative">
        <input
          type="text"
          id="property-size"
          name="property-size"
          placeholder="Property Size (sqm)*"
          value={formData.propertySize || ''}
          onChange={(e) => onInputChange('propertySize', e.target.value)}
          className="w-full rounded-md border border-blue-300 bg-white py-3 px-4 text-[#7ea1b6] placeholder-[#7ea1b6] text-base focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />
      </div>
      {/* Parking Space */}
      <div>
        <label className="font-semibold text-sm text-black mb-1 block">
          Parking Space
        </label>
        <div className="flex space-x-6 text-[#7ea1b6] text-base">
          <label className="inline-flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="parking-space"
              value="yes"
              checked={formData.parkingSpace === 'yes'}
              onChange={(e) => onInputChange('parkingSpace', e.target.value)}
              className="w-5 h-5 border border-blue-300 checked:bg-[#7ea1b6] checked:border-[#7ea1b6] focus:ring-2 focus:ring-orange-400"
            />
            <span>Yes</span>
          </label>
          <label className="inline-flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="parking-space"
              value="no"
              checked={formData.parkingSpace === 'no'}
              onChange={(e) => onInputChange('parkingSpace', e.target.value)}
              className="w-5 h-5 border border-blue-300 checked:bg-[#7ea1b6] checked:border-[#7ea1b6] focus:ring-2 focus:ring-orange-400"
            />
            <span>No</span>
          </label>
        </div>
      </div>
      {/* Agent Fee */}
      <div className="flex items-center border border-blue-300 rounded-lg px-4 py-3 text-blue-700 text-base font-medium bg-blue-50/30 focus-within:ring-2 focus-within:ring-orange-400 focus-within:border-orange-400 transition-all duration-200">
        <span className="mr-3 font-semibold text-orange-600 bg-orange-100 px-2 py-1 rounded">
          GH₵
        </span>
        <input
          type="text"
          id="agent-fee"
          name="agent-fee"
          placeholder="Agent Fee"
          value={formData.agentFee || ''}
          onChange={(e) => onInputChange('agentFee', e.target.value)}
          className="w-full bg-transparent placeholder-blue-400 focus:outline-none text-blue-700 text-base font-medium"
        />
      </div>
    </div>
  );
};

export default HouseSaleSpecificationFields;
