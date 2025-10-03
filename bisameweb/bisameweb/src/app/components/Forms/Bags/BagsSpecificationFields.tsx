import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { BagsFormData } from './types';
import { useBagsData } from './useBagsData';

interface BagsSpecificationFieldsProps {
  formData: BagsFormData;
  onInputChange: (field: keyof BagsFormData, value: any) => void;
}

const BagsSpecificationFields: React.FC<BagsSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useBagsData();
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

  const handleDropdownToggle = (field: keyof BagsFormData) => {
    setOpenDropdown(openDropdown === field ? null : field);
  };

  const handleOptionSelect = (field: keyof BagsFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
    // Clear dependent fields if needed (not required for Bags)
  };

  // Multi-select for features
  const handleFeatureToggle = (feature: string) => {
    const current = formData.features || [];
    if (current.includes(feature)) {
      onInputChange('features', current.filter((f: string) => f !== feature));
    } else {
      onInputChange('features', [...current, feature]);
    }
  };

  const renderDropdownField = (field: keyof BagsFormData, label: string, options: string[], disabled: boolean, required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => !disabled && handleDropdownToggle(field)}
        disabled={disabled}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
          disabled
            ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
            : 'border-blue-300 text-[#6b8ba6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer'
        }`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-[#6b8ca6]' : (disabled ? 'text-[#cbd7e4]' : 'text-[#6b8ca6]')}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${
            openDropdown === field ? 'rotate-180' : ''
          } ${disabled ? 'text-[#cbd7e4]' : 'text-[#6b8ca6]'}`} 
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
          {Array.from({ length: 8 }).map((_, index) => (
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
        <p className="text-red-700">Error loading bags data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No bags data available. Please check API configuration.</p>
        {/* <p className="text-sm text-gray-600 mt-2">Expected endpoint: /api/PostForm/Repository/Bags</p> */}
      </div>
    );
  }

  // Extract options from API data
  const brands = data?.brand?.map(b => b.brand.trim()) || [];
  const genders = data?.gender?.map(g => g.gender) || [];
  const types = data?.types?.map(t => t.type) || [];
  const colors = data?.color?.map(c => c.color) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const exchanges = data?.exchange?.map(e => e.exchange) || [];
  const exteriors = data?.exterior?.map(e => e.exterior) || [];
  const linings = data?.lining?.map(l => l.lining) || [];
  const sizes = data?.size?.map(s => s.size) || [];
  const features = data?.feature?.map(f => f.name) || [];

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
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#6b8ca6] text-base placeholder-[#6b8ca6] focus:outline-none focus:ring-1 focus:ring-[#a7c0d9] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
        />
        <span className="absolute top-2 right-3 text-xs text-[#6b8ca6] select-none">
          {titleCount} / 60
        </span>
      </div>
      {/* Specification Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('brand', 'Brand', brands, false, true)}
        {renderDropdownField('gender', 'Gender', genders, false, true)}
        {renderDropdownField('type', 'Type', types, false, true)}
        {renderDropdownField('color', 'Color', colors, false, true)}
        {renderDropdownField('condition', 'Condition', conditions, false, true)}
        {renderDropdownField('exchange', 'Exchange Possible', exchanges, false, false)}
        {renderDropdownField('exterior', 'Exterior Material', exteriors, false, false)}
        {renderDropdownField('lining', 'Lining Material', linings, false, false)}
        {/* Size and Features dropdowns side by side, full width */}
        <div className="col-span-1 sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            {renderDropdownField('size', 'Size', sizes, false, false)}
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => handleDropdownToggle('features')}
              className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#6b8ca6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer min-h-[48px]`}
              aria-label="Select Features"
              style={{ minHeight: '48px' }}
            >
              <span className="flex flex-nowrap gap-1 items-center max-w-full overflow-hidden">
                {formData.features && formData.features.length > 0 ? (
                  <>
                    {formData.features.slice(0, 2).map((feature, idx) => (
                      <span
                        key={feature}
                        className="flex items-center bg-orange-100 text-orange-700 border border-orange-300 rounded-full px-2 py-0.5 text-xs mr-1 whitespace-nowrap max-w-[90px] overflow-hidden text-ellipsis"
                        style={{ maxWidth: '90px' }}
                      >
                        <span className="truncate">{feature}</span>
                        <span
                          onClick={e => { e.stopPropagation(); handleFeatureToggle(feature); }}
                          className="ml-1 text-orange-500 hover:text-orange-700 cursor-pointer flex items-center"
                          tabIndex={0}
                          aria-label={`Remove ${feature}`}
                          role="button"
                          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleFeatureToggle(feature); } }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </span>
                      </span>
                    ))}
                    {formData.features.length > 2 && (
                      <span className="text-xs text-[#6b8ca6] whitespace-nowrap">+{formData.features.length - 2} more</span>
                    )}
                  </>
                ) : (
                  <span className="text-[#6b8ca6]">Features</span>
                )}
              </span>
              <ChevronDownIcon 
                className={`w-4 h-4 transition-transform ${openDropdown === 'features' ? 'rotate-180' : ''} text-[#6b8ca6]'`} 
              />
            </button>
            {openDropdown === 'features' && features.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {features.map((feature, idx) => (
                  <label key={feature} className="flex items-center px-4 py-2 hover:bg-orange-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.features && formData.features.includes(feature)}
                      onChange={() => handleFeatureToggle(feature)}
                      className="mr-2 accent-orange-500"
                    />
                    <span className="text-[#6b8ca6]">{feature}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BagsSpecificationFields;
