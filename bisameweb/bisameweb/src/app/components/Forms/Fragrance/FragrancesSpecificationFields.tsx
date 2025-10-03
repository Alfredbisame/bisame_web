import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { FragranceFormData } from './types';
import { useFragranceData } from './useFragranceData';

interface FragrancesSpecificationFieldsProps {
  formData: FragranceFormData;
  onInputChange: (field: keyof FragranceFormData, value: string) => void;
}

const FragrancesSpecificationFields: React.FC<FragrancesSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useFragranceData();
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

  const handleOptionSelect = (field: keyof FragranceFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  const renderDropdownField = (field: keyof FragranceFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-4 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#6f8ea4] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-[#6f8ea4]' : 'text-[#6f8ea4]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-[#8aa6b8]'`} 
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
          {Array.from({ length: 3 }).map((_, index) => (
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
        <p className="text-red-700">Error loading fragrance data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No fragrance data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const genders = data?.gender?.map(g => g.gender) || [];
  const brands = data?.brand?.map(b => b.brand.trim()) || [];
  const formulations = data?.formulation?.map(f => f.formulation) || [];

  return (
    <div ref={dropdownRef} className="space-y-6">
      {/* Title Textarea with Counter */}
      <div className="relative">
        <textarea
          maxLength={60}
          rows={1}
          placeholder="Title*"
          value={formData.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#6f8ea4] text-base placeholder-[#6f8ea4] resize-none focus:outline-none focus:ring-1 focus:ring-[#8aa6b8] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
          aria-describedby="title-counter"
        />
        <div
          id="title-counter"
          className="absolute top-2 right-3 text-xs text-[#8aa6b8] select-none"
        >
          {titleCount} / 60
        </div>
      </div>

      {/* Specification Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('gender', 'Gender', genders, true)}
        {renderDropdownField('brand', 'Brand', brands, true)}
        {/* Collection Input */}
        {/* <input
          type="text"
          placeholder="Collection"
          value={formData.collection}
          onChange={(e) => onInputChange('collection', e.target.value)}
          className="border border-[#8aa6b8] rounded-md px-4 py-4 text-[#6f8ea4] text-base w-full focus:outline-none focus:ring-1 focus:ring-[#8aa6b8] placeholder-[#6f8ea4] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        /> */}
        {/* Perfume Type Dropdown */}
        {/* <button
          type="button"
          onClick={() => {}}
          className="flex justify-between items-center border border-blue-300 rounded-md px-4 py-4 text-[#6f8ea4] text-base w-full focus:outline-none hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-haspopup="listbox"
          aria-expanded="false"
        >
          <input
            type="text"
            placeholder="Perfume Type"
            value={formData.perfumeType}
            onChange={(e) => onInputChange('perfumeType', e.target.value)}
            className="w-full bg-transparent placeholder-[#6f8ea4] focus:outline-none text-[#6f8ea4] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#8aa6b8]" />
        </button> */}
        {/* Scent Dropdown */}
        {/* <button
          type="button"
          onClick={() => {}}
          className="flex justify-between items-center border border-blue-300 rounded-md px-4 py-4 text-[#6f8ea4] text-base w-full focus:outline-none hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-haspopup="listbox"
          aria-expanded="false"
        >
          <input
            type="text"
            placeholder="Scent"
            value={formData.scent}
            onChange={(e) => onInputChange('scent', e.target.value)}
            className="w-full bg-transparent placeholder-[#6f8ea4] focus:outline-none text-[#6f8ea4] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#8aa6b8]" />
        </button> */}
        {renderDropdownField('formulation', 'Formulation', formulations, true)}
        {/* Volume Input */}
        {/* <input
          type="text"
          placeholder="Volume (ml)"
          value={formData.volume}
          onChange={(e) => onInputChange('volume', e.target.value)}
          className="border border-blue-300 rounded-md px-4 py-4 text-[#6f8ea4] text-base w-full focus:outline-none focus:ring-1 focus:ring-[#8aa6b8] placeholder-[#6f8ea4] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        /> */}
      </div>
    </div>
  );
};

export default FragrancesSpecificationFields;
