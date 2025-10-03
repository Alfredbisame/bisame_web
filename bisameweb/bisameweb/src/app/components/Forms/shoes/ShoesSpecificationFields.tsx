import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { ShoesFormData } from './types';
import { useShoesData } from './useShoesData';

interface ShoesSpecificationFieldsProps {
  formData: ShoesFormData;
  onInputChange: (field: keyof ShoesFormData, value: string) => void;
}

const ShoesSpecificationFields: React.FC<ShoesSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useShoesData();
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
    onInputChange(field as keyof ShoesFormData, value);
    setOpenDropdown(null);
  };

  const renderDropdownField = (field: keyof ShoesFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-blue-700' : 'text-blue-700'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-blue-500`} 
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
          {Array.from({ length: 9 }).map((_, index) => (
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
        <p className="text-red-700">Error loading shoes data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No shoes data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const brands = data?.brand?.map(b => b.brand.trim()) || [];
  const types = data?.types?.map(t => t.type) || [];
  const genders = data?.gender?.map(g => g.gender) || [];
  const colors = data?.color?.map(c => c.color) || [];
  const sizes = data?.size?.map(s => s.size) || [];
  const materials = data?.material?.map(m => m.material) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const exchanges = data?.exchange?.map(e => e.exchange) || [];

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
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-blue-700 text-base placeholder-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-300 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
        />
        <span className="absolute top-2 right-3 text-xs text-blue-500 select-none">
          {titleCount} / 60
        </span>
      </div>
      {/* Specification Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('brand', 'Brand', brands, true)}
        {renderDropdownField('type', 'Type', types, true)}
        {renderDropdownField('gender', 'Gender', genders, true)}
        {renderDropdownField('color', 'Color', colors, true)}
        {renderDropdownField('size', 'Size', sizes, true)}
        {renderDropdownField('material', 'Upper Material', materials, false)}
        {renderDropdownField('condition', 'Condition', conditions, true)}
        {renderDropdownField('exchange', 'Exchange Possible', exchanges, false)}
      </div>
    </div>
  );
};

export default ShoesSpecificationFields;
