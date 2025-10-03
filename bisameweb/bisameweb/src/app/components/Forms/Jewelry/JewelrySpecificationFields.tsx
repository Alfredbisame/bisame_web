import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { JewelryFormData } from './types';
import { useJewelryData } from './useJewelryData';

interface JewelrySpecificationFieldsProps {
  formData: JewelryFormData;
  onInputChange: (field: string, value: string) => void;
}

const JewelrySpecificationFields: React.FC<JewelrySpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useJewelryData();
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

  const handleOptionSelect = (field: string, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  const renderDropdownField = (field: keyof JewelryFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7a9ebd] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-[#7a9ebd]' : 'text-[#7a9ebd]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-[#7a9ebd]'`} 
        />
      </button>
      {openDropdown === field && options.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleOptionSelect(field as string, option)}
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
          {Array.from({ length: 7 }).map((_, index) => (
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
        <p className="text-red-700">Error loading jewelry data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No jewelry data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const genders = data?.gender?.map(g => g.gender) || [];
  const brands = data?.brand?.map(b => b.brand.trim()) || [];
  const types = data?.types?.map(t => t.type) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const materials = data?.material?.map(m => m.material) || [];
  const colors = data?.color?.map(c => c.color) || [];
  const exchanges = data?.exchange?.map(e => e.exchange) || [];

  return (
    <div ref={dropdownRef} className="space-y-6">
      {/* Title Input with Counter */}
      <div className="relative">
        <input
          type="text"
          maxLength={60}
          placeholder="Title*"
          value={formData.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9ebd] placeholder-[#7a9ebd] focus:outline-none focus:ring-1 focus:ring-blue-300 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
        />
        <span className="absolute top-2 right-3 text-xs text-[#7a9ebd] select-none">
          {titleCount} / 60
        </span>
      </div>
      {/* Specification Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('gender', 'Gender', genders, true)}
        {renderDropdownField('brand', 'Brand', brands, true)}
        {renderDropdownField('type', 'Type', types, true)}
        {renderDropdownField('condition', 'Condition', conditions, true)}
        {renderDropdownField('material', 'Main Material', materials, true)}
        {renderDropdownField('color', 'Color', colors, false)}
        {renderDropdownField('exchange', 'Exchange Possible', exchanges, false)}
      </div>
    </div>
  );
};

export default JewelrySpecificationFields;
