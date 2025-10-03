import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { LandSaleFormData } from './types';
import { useLandSaleData } from './useLandSaleData';

interface LandSaleSpecificationFieldsProps {
  formData: LandSaleFormData;
  onInputChange: (field: keyof LandSaleFormData, value: any) => void;
}

const LandSaleSpecificationFields: React.FC<LandSaleSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useLandSaleData();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [titleCount, setTitleCount] = useState(0);
  const [addressCount, setAddressCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTitleCount(formData.title?.length || 0);
  }, [formData.title]);

  useEffect(() => {
    setAddressCount(formData.address?.length || 0);
  }, [formData.address]);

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

  const handleAddressChange = (value: string) => {
    if (value.length <= 50) {
      onInputChange('address', value);
      setAddressCount(value.length);
    }
  };

  const handleDropdownToggle = (field: string) => {
    setOpenDropdown(openDropdown === field ? null : field);
  };

  const handleOptionSelect = (field: keyof LandSaleFormData, value: string) => {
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

  const renderDropdownField = (field: keyof LandSaleFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-4 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7ea1b6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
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
      <div className="space-y-4">
        <div className="border border-blue-200 rounded-md px-4 py-3 bg-blue-50 animate-pulse">
          <div className="h-6 bg-blue-200 rounded"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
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
        <p className="text-red-700">Error loading land sale data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No land sale data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const types = data?.types?.map(t => t.type) || [];
  const propertyUses = data?.used?.map(u => u.use) || [];
  const listingBy = data?.listingby?.map(l => l.listingby) || [];
  const facilities = data?.facilite?.map(f => f.name) || [];

  return (
    <div ref={dropdownRef} className="space-y-4">
      {/* Title Field */}
      <div className="relative">
        <textarea
          maxLength={60}
          rows={2}
          placeholder="Title*"
          value={formData.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7ea1b6] text-base resize-none focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />
        <div className="absolute top-2 right-3 text-xs text-[#7ea1b6] select-none">
          {titleCount} / 60
        </div>
      </div>

      {/* First Grid Row - Type and Address */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('type', 'Type', types, true)}
        <div className="relative">
          <textarea
            maxLength={50}
            rows={1}
            placeholder="Address*"
            value={formData.address || ''}
            onChange={(e) => handleAddressChange(e.target.value)}
            className="w-full border border-blue-300 rounded-md px-4 py-4 text-[#7ea1b6] text-base resize-none focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          />
          <div className="absolute top-2 right-3 text-xs text-[#7ea1b6] select-none">
            {addressCount} / 50
          </div>
        </div>
      </div>

      {/* Second Grid Row - Square Metres and Property Use */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Square Metres (sqm)*"
          value={formData.squareMetres || ''}
          onChange={(e) => onInputChange('squareMetres', e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-4 text-[#7ea1b6] text-base focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />
        {renderDropdownField('propertyUse', 'Property Use', propertyUses, true)}
      </div>

      {/* Facilities Field: Multi-select dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => handleDropdownToggle('facilities')}
          className={`w-full border rounded-md text-base font-normal px-4 py-4 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7ea1b6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer min-h-[48px]`}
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

      {/* Third Grid Row - Listing by and Outright price */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
        {renderDropdownField('listingBy', 'Listing by', listingBy, true)}
        {/* Outright price select can remain static for now */}
        {/*
        <div className="relative">
          <select
            value={formData.outrightPrice || ''}
            onChange={(e) => onInputChange('outrightPrice', e.target.value)}
            className="w-full border border-blue-300 rounded-md px-4 py-4 text-[#7ea1b6] text-base appearance-none focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          >
            <option disabled value="">Outright price</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
          <ChevronDownIcon className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-[#7ea1b6] pointer-events-none" />
        </div>
        */}
      </div>
    </div>
  );
};

export default LandSaleSpecificationFields;
