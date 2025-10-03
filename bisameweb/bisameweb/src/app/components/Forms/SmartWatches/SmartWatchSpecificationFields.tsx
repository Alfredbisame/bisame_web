import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { SmartWatchFormData, SmartWatchModel } from './types';
import { useSmartWatchData } from './useSmartWatchData';

interface SmartWatchSpecificationFieldsProps {
  formData: SmartWatchFormData;
  onInputChange: (field: string, value: string) => void;
}

const SmartWatchSpecificationFields: React.FC<SmartWatchSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useSmartWatchData();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [titleCount, setTitleCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debug: Log the received data
  useEffect(() => {
    if (data) {
      console.log('SmartWatch API Data received:', data);
      console.log('Data structure:', JSON.stringify(data, null, 2));
    }
    if (isError) {
      console.error('API Error:', errorMessage);
    }
  }, [data, isError, errorMessage]);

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

  // Get available options based on current selections
  const getAvailableBrands = (): string[] => {
    if (!data?.smartWatchesbrand) return [];
    return data.smartWatchesbrand.map(brand => brand.brand);
  };

  const getAvailableModels = (): SmartWatchModel[] => {
    if (!data?.smartWatchesbrand || !formData.brand) return [];
    const selectedBrand = data.smartWatchesbrand.find(brand => brand.brand === formData.brand);
    return selectedBrand?.model || [];
  };

  const getSelectedModel = (): SmartWatchModel | null => {
    if (!formData.model) return null;
    const availableModels = getAvailableModels();
    return availableModels.find(model => model.model === formData.model) || null;
  };

  const getAvailableColors = (): string[] => {
    if (!data?.color) return [];
    return data.color.map(c => c.color);
  };

  const getAvailableMaterials = (): string[] => {
    if (!data?.material) return [];
    return data.material.map(m => m.material);
  };

  const getAvailableTypes = (): string[] => {
    // This will be populated from API data when available
    // For now, return empty array until API provides type data
    if (!data?.watchTypes) return [];
    return data.watchTypes.map(t => t.type);
  };

  const getAvailableOptions = (field: string): string[] => {
    const selectedModel = getSelectedModel();
    if (!selectedModel) return [];

    switch (field) {
      case 'condition':
        return selectedModel.condition.map(c => c.condition);
      default:
        return [];
    }
  };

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
    
    // Clear dependent fields when parent field changes
    if (field === 'brand') {
      onInputChange('model', '');
      onInputChange('condition', '');
    } else if (field === 'model') {
      onInputChange('condition', '');
    }
  };

  const renderDropdownField = (field: string, label: string, options: string[], disabled: boolean, required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => !disabled && handleDropdownToggle(field)}
        disabled={disabled}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
          disabled
            ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
            : 'border-blue-300 text-[#6b8ca6] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer'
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
        <p className="text-red-700">Error loading smart watch data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  // Fallback message if no data available
  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No smart watch data available. Please check API configuration.</p>
        <p className="text-sm text-gray-600 mt-2">Expected endpoint: /api/PostForm/Repository/SmartWatches</p>
      </div>
    );
  }

  const brands = getAvailableBrands();
  const models = getAvailableModels();
  const modelNames = models.map(m => m.model);
  const colors = getAvailableColors();
  const materials = getAvailableMaterials();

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
        {/* Brand Selection */}
        {renderDropdownField('brand', 'Brand', brands, false, true)}
        
        {/* Model Selection */}
        {renderDropdownField('model', 'Model', modelNames, !formData.brand, true)}
        
        {/* Type Selection */}
        {renderDropdownField('type', 'Type', getAvailableTypes(), false, true)}
        
        {/* Band Color Selection */}
        {renderDropdownField('bandColor', 'Band Color', colors, false, false)}
        
        {/* Band Material Selection */}
        {renderDropdownField('bandMaterial', 'Band Material', materials, false, false)}
        
        {/* Condition Selection */}
        {renderDropdownField('condition', 'Condition', getAvailableOptions('condition'), !formData.model, true)}
      </div>
    </div>
  );
};

export default SmartWatchSpecificationFields;
