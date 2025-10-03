import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useFurnitureData } from './useFurnitureData';
import { FurnitureFormData } from './types';

interface FurnitureSpecificationFieldsProps {
  formData: FurnitureFormData;
  onInputChange: (field: keyof FurnitureFormData, value: any) => void;
}

const FurnitureSpecificationFields: React.FC<FurnitureSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useFurnitureData();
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

  const handleOptionSelect = (field: keyof FurnitureFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  // Multi-select for material
  const handleMaterialToggle = (material: string) => {
    const current = formData.material || [];
    if (current.includes(material)) {
      onInputChange('material', current.filter((m: string) => m !== material));
    } else {
      onInputChange('material', [...current, material]);
    }
  };

  // Extract options from API data
  const brands = data?.brand?.map(b => b.brand) || [];
  const types = data?.types?.map(t => t.type) || [];
  const materials = data?.furnture?.map(m => m.name) || [];
  const rooms = data?.furntureroom?.map(r => r.name) || [];
  const colors = data?.color?.map(c => c.color) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const uses = data?.use?.map(u => u.use) || [];

  const renderDropdownField = (field: keyof FurnitureFormData, label: string, options: string[], required: boolean, colSpan?: string) => (
    <div key={field} className={`relative ${colSpan || ''}`}>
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

  // Multi-select dropdown for material
  const renderMaterialDropdown = () => (
    <div key="material" className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle('material')}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer min-h-[48px]`}
        aria-label="Select Material"
        style={{ minHeight: '48px' }}
      >
        <span className="flex flex-nowrap gap-1 items-center max-w-full overflow-hidden">
          {formData.material && formData.material.length > 0 ? (
            <>
              {formData.material.slice(0, 2).map((material, idx) => (
                <span
                  key={material}
                  className="flex items-center bg-orange-100 text-orange-700 border border-orange-300 rounded-full px-2 py-0.5 text-xs mr-1 whitespace-nowrap max-w-[90px] overflow-hidden text-ellipsis"
                  style={{ maxWidth: '90px' }}
                >
                  <span className="truncate">{material}</span>
                  <span
                    onClick={e => { e.stopPropagation(); handleMaterialToggle(material); }}
                    className="ml-1 text-orange-500 hover:text-orange-700 cursor-pointer flex items-center"
                    tabIndex={0}
                    aria-label={`Remove ${material}`}
                    role="button"
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleMaterialToggle(material); } }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </span>
                </span>
              ))}
              {formData.material.length > 2 && (
                <span className="text-xs text-blue-700 whitespace-nowrap">+{formData.material.length - 2} more</span>
              )}
            </>
          ) : (
            <span className="text-blue-700">Material</span>
          )}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === 'material' ? 'rotate-180' : ''} text-blue-500`} 
        />
      </button>
      {openDropdown === 'material' && materials.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {materials.map((material, idx) => (
            <label key={material} className="flex items-center px-4 py-2 hover:bg-orange-50 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.material && formData.material.includes(material)}
                onChange={() => handleMaterialToggle(material)}
                className="mr-2 accent-orange-500"
              />
              <span className="text-blue-700">{material}</span>
            </label>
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
        <p className="text-red-700">Error loading furniture data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No furniture data available. Please check API configuration.</p>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className="space-y-4">
      {/* Title Input Field */}
      <div className="relative">
        <textarea
          maxLength={60}
          rows={2}
          placeholder="Title*"
          value={formData.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 resize-none text-blue-700 text-base placeholder-blue-400 focus:outline-none hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
          aria-describedby="title-counter"
        />
        <div
          id="title-counter"
          className="absolute top-2 right-3 text-xs text-blue-500 select-none"
        >
          {titleCount} / 60
        </div>
      </div>
      {/* Specification Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('brand', 'Brand', brands, true)}
        {renderDropdownField('type', 'Type', types, true)}
        {renderMaterialDropdown()}
        {renderDropdownField('room', 'Room', rooms, false)}
        {renderDropdownField('color', 'Color', colors, false)}
        {renderDropdownField('condition', 'Condition', conditions, true)}
        {renderDropdownField('placeOfUse', 'Place of Use', uses, false, 'col-span-1 sm:col-span-2')}
      </div>
    </div>
  );
};

export default FurnitureSpecificationFields;
