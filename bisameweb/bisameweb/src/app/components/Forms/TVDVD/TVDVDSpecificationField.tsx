import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useTVDVDData } from './useTVDVDData';
import { TVDVDFormData } from './types';

interface TVDVDpecificationFieldsProps {
  formData: TVDVDFormData;
  onInputChange: (field: keyof TVDVDFormData, value: string) => void;
}

const TVDVDSpecificationFields: React.FC<TVDVDpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useTVDVDData();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [titleCount, setTitleCount] = useState(0);
  const [modelCount, setModelCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTitleCount(formData.title?.length || 0);
  }, [formData.title]);

  useEffect(() => {
    setModelCount(formData.model?.length || 0);
  }, [formData.model]);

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

  const handleModelChange = (value: string) => {
    if (value.length <= 20) {
      onInputChange('model', value);
      setModelCount(value.length);
    }
  };

  const handleDropdownToggle = (field: string) => {
    setOpenDropdown(openDropdown === field ? null : field);
  };

  const handleOptionSelect = (field: keyof TVDVDFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  // Extract options from API data
  const brands = data?.brand?.map(b => b.brand) || [];
  const types = data?.types?.map(t => t.type) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const exchanges = data?.exchange?.map(e => e.exchange) || [];

  // Find the selected type object for nested options
  const selectedTypeObj = data?.types?.find(t => t.type === formData.type);
  const displays = selectedTypeObj?.display?.map(d => d.display) || [];
  const technologies = selectedTypeObj?.technology?.map(t => t.technology) || [];
  const resolutions = selectedTypeObj?.resolution?.map(r => r.resolution) || [];
  const ratios = selectedTypeObj?.ratio?.map(r => r.ratio) || [];
  const osOptions = selectedTypeObj?.os?.map(o => o.os) || [];
  const storageOptions = selectedTypeObj?.storagecapacity?.map(s => s.storage) || [];
  const ramOptions = selectedTypeObj?.ram?.map(r => r.ram) || [];

  const renderDropdownField = (field: keyof TVDVDFormData, label: string, options: string[], required: boolean, colSpan?: string) => (
    <div key={field} className={`relative ${colSpan || ''}`}>
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7a9dbd] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-[#7a9dbd]' : 'text-[#7a9dbd]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-[#7a9dbd]'`} 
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
        <p className="text-red-700">Error loading TV/DVD data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No TV/DVD data available. Please check API configuration.</p>
      </div>
    );
  }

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
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base resize-none focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] placeholder-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />
        <div className="absolute top-1 right-3 text-xs text-[#7a9dbd] select-none">
          {titleCount} / 60
        </div>
      </div>
      {/* First Row - Type and Brand */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('type', 'Type', types, true)}
        {renderDropdownField('brand', 'Brand', brands, true)}
      </div>
      {/* Second Row - Model and Condition */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative">
          <textarea
            maxLength={20}
            rows={1}
            placeholder="Model*"
            value={formData.model || ''}
            onChange={(e) => handleModelChange(e.target.value)}
            className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base resize-none focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] placeholder-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          />
          <div className="absolute top-1 right-3 text-xs text-[#7a9dbd] select-none">
            {modelCount} / 20
          </div>
        </div>
        {renderDropdownField('condition', 'Condition', conditions, true)}
      </div>
      {/* Third Row - Nested Type Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {displays.length > 0 && renderDropdownField('display', 'Display', displays, false)}
        {technologies.length > 0 && renderDropdownField('technology', 'Technology', technologies, false)}
        {resolutions.length > 0 && renderDropdownField('resolution', 'Resolution', resolutions, false)}
        {ratios.length > 0 && renderDropdownField('ratio', 'Ratio', ratios, false)}
        {osOptions.length > 0 && renderDropdownField('os', 'OS', osOptions, false)}
        {storageOptions.length > 0 && renderDropdownField('storagecapacity', 'Storage Capacity', storageOptions, false)}
        {ramOptions.length > 0 && renderDropdownField('ram', 'RAM', ramOptions, false)}
      </div>
      {/* Fourth Row - Exchange Possible */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('exchangePossible', 'Exchange Possible', exchanges, false)}
      </div>
    </div>
  );
};

export default TVDVDSpecificationFields;
