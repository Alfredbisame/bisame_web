import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { CommercialPropertyRentFormData } from './types';
import { useCommercialPropertyRentData } from './useCommercialPropertyRentData';

interface CommercialPropertyRentSpecificationFieldsProps {
  formData: CommercialPropertyRentFormData;
  onInputChange: (field: keyof CommercialPropertyRentFormData, value: string) => void;
}

const CommercialPropertyRentSpecificationFields: React.FC<CommercialPropertyRentSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useCommercialPropertyRentData();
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

  const handleOptionSelect = (field: keyof CommercialPropertyRentFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  const renderDropdownField = (field: keyof CommercialPropertyRentFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7a9eb1] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-[#7a9eb1]' : 'text-[#7a9eb1]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-[#7a9eb1]'`} 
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, index) => (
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
        <p className="text-red-700">Error loading commercial property rent data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No commercial property rent data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const propertyTypes = data?.types?.map(t => t.type) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const furnishings = data?.furnished?.map(f => f.furnished) || [];
  const parkingSpaces = data?.number?.map(n => n.number) || [];
  const listingBy = data?.listingby?.map(l => l.listingby) || [];

  return (
    <div ref={dropdownRef} className="space-y-6">
      {/* Title Field */}
      <div className="relative">
        <textarea
          maxLength={60}
          rows={2}
          placeholder="Title*"
          value={formData.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9eb1] text-base resize-none focus:outline-none focus:ring-1 focus:ring-[#7a9eb1] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
          aria-describedby="title-count"
        />
        <div
          id="title-count"
          className="absolute top-1 right-2 text-xs text-[#7a9eb1] select-none"
        >
          {titleCount} / 60
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Address Field */}
        <div className="relative">
          <textarea
            maxLength={50}
            rows={2}
            placeholder="Address*"
            value={formData.address || ''}
            onChange={(e) => handleAddressChange(e.target.value)}
            className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9eb1] text-base resize-none focus:outline-none focus:ring-1 focus:ring-[#7a9eb1] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
            aria-required="true"
            aria-describedby="address-count"
          />
          <div
            id="address-count"
            className="absolute top-1 right-2 text-xs text-[#7a9eb1] select-none"
          >
            {addressCount} / 50
          </div>
        </div>
        {renderDropdownField('propertyType', 'Property Type', propertyTypes, true)}
        {renderDropdownField('condition', 'Condition', conditions, true)}
        {renderDropdownField('furnishing', 'Furnishing', furnishings, true)}
        {renderDropdownField('parkingSpaces', 'Parking Spaces', parkingSpaces, false)}
        <input
          type="text"
          placeholder="Square Metres (sqm)*"
          value={formData.squareMetres || ''}
          onChange={(e) => onInputChange('squareMetres', e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9eb1] text-base focus:outline-none focus:ring-1 focus:ring-[#7a9eb1] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
        />
      </div>

      {/* Secure Parking Section */}
      <div className="flex flex-col space-y-2">
        <label className="font-semibold text-[#1a1a1a]">Secure Parking</label>
        <label className="inline-flex items-center space-x-2 text-[#7a9eb1] text-base cursor-pointer">
          <input
            type="checkbox"
            checked={formData.secureParking === 'yes'}
            onChange={(e) => onInputChange('secureParking', e.target.checked ? 'yes' : 'no')}
            className="form-checkbox w-5 h-5 border border-blue-300 rounded text-orange-500 focus:ring-orange-400"
          />
          <span>Yes</span>
        </label>
      </div>

      {/* Minimum Rent Time and Listing by Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Minimum Rent Time (days)"
          value={formData.minimumRentTime || ''}
          onChange={(e) => onInputChange('minimumRentTime', e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9eb1] text-base focus:outline-none focus:ring-1 focus:ring-[#7a9eb1] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />
        {renderDropdownField('listingBy', 'Listing by', listingBy, false)}
      </div>
    </div>
  );
};

export default CommercialPropertyRentSpecificationFields;
