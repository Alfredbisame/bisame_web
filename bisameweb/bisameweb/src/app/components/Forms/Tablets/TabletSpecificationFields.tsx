import React, { useState, useEffect, useRef } from 'react';
import { ChevronRightIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { TabletFormData, TabletModel } from './types';
import { useTabletData } from './useTabletData';

interface TabletSpecificationFieldsProps {
  formData: TabletFormData;
  onInputChange: (field: string, value: string) => void;
}

const TabletSpecificationFields: React.FC<TabletSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useTabletData();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debug: Log the received data
  useEffect(() => {
    if (data) {
      console.log('Tablet API Data received:', data);
      console.log('Data structure:', JSON.stringify(data, null, 2));
    }
    if (isError) {
      console.error('API Error:', errorMessage);
    }
  }, [data, isError, errorMessage]);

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
    if (!data?.tabletsbrand) return [];
    return data.tabletsbrand.map(brand => brand.brand);
  };

  const getAvailableModels = (): TabletModel[] => {
    if (!data?.tabletsbrand || !formData.brand) return [];
    const selectedBrand = data.tabletsbrand.find(brand => brand.brand === formData.brand);
    return selectedBrand?.model || [];
  };

  const getSelectedModel = (): TabletModel | null => {
    if (!formData.model) return null;
    const availableModels = getAvailableModels();
    console.log('Looking for model:', formData.model);
    console.log('In available models:', availableModels);
    return availableModels.find(model => model.model === formData.model) || null;
  };

  const getAvailableOptions = (field: string): string[] => {
    const selectedModel = getSelectedModel();
    if (!selectedModel) return [];

    switch (field) {
      case 'condition':
        return selectedModel.condition.map(c => c.condition);
      case 'storageCapacity':
        return selectedModel.storage.map(s => s.storage);
      case 'color':
        return selectedModel.color.map(c => c.color);
      case 'ram':
        return selectedModel.ram.map(r => r.ram);
      case 'exchangePossible':
        return selectedModel.exchange.map(e => e.exchange);
      case 'sim':
        return selectedModel.sim.map(s => s.sim);
      default:
        return [];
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
      onInputChange('storageCapacity', '');
      onInputChange('color', '');
      onInputChange('ram', '');
      onInputChange('exchangePossible', '');
    } else if (field === 'model') {
      onInputChange('condition', '');
      onInputChange('storageCapacity', '');
      onInputChange('color', '');
      onInputChange('ram', '');
      onInputChange('exchangePossible', '');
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
            : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer'
        }`}
        aria-label={`Select ${label}`}
      >
        <span className={formData[field] ? 'text-blue-700' : (disabled ? 'text-[#cbd7e4]' : 'text-[#7a9dbd]')}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${
            openDropdown === field ? 'rotate-180' : ''
          } ${disabled ? 'text-[#cbd7e4]' : 'text-[#7a9dbd]'}`} 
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

  const renderInputField = (field: string, label: string, disabled: boolean, required: boolean, value?: string) => (
    <div key={field} className="relative">
      <label
        htmlFor={field}
        className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 ${
          disabled
            ? 'border-blue-200 text-blue-300 bg-blue-50 cursor-not-allowed'
            : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
        }`}
      >
        <input
          type="text"
          id={field}
          name={field}
          placeholder={`${label}${required ? '*' : ''}`}
          value={value || formData[field] || ''}
          onChange={(e) => onInputChange(field, e.target.value)}
          disabled={disabled}
          readOnly={!!value}
          className={`w-full bg-transparent focus:outline-none ${
            disabled 
              ? 'placeholder-[#cbd7e4] cursor-not-allowed' 
              : 'placeholder-[#7a9dbd]'
          }`}
          aria-required={required}
        />
        <ChevronRightIcon 
          className={`w-4 h-4 ${
            disabled ? 'text-[#cbd7e4]' : 'text-[#7a9dbd]'
          }`} 
        />
      </label>
    </div>
  );

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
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
        <p className="text-red-700">Error loading tablet data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }   

  // Fallback message if no data available
  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-orange-500">No tablet data available. Please check API configuration.</p>
        {/* <p className="text-sm text-gray-600 mt-2">Expected endpoint: /api/PostForm/Repository/Tablets</p> */}
      </div>
    );
  }

  const selectedModel = getSelectedModel();
  const brands = getAvailableBrands();
  const models = getAvailableModels();
  const modelNames = models.map(m => m.model);

  // console.log('Brands:', brands);
  // console.log('Models:', models);
  // console.log('Model Names:', modelNames);
  // console.log('Form Data Brand:', formData.brand);

  return (
    <div ref={dropdownRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {/* Brand Selection */}
      {renderDropdownField('brand', 'Brand', brands, false, true)}
      
      {/* Model Selection */}
      {renderDropdownField('model', 'Model', modelNames, !formData.brand, true)}
      
      {/* Condition Selection */}
      {renderDropdownField('condition', 'Condition', getAvailableOptions('condition'), !formData.model, true)}
      
      {/* Storage Capacity Selection */}
      {renderDropdownField('storageCapacity', 'Storage Capacity', getAvailableOptions('storageCapacity'), !formData.model, true)}
      
      {/* Screen Size (from model data) */}
      {renderInputField('screenSize', 'Screen Size', !formData.model, true, selectedModel?.screenSize)}
      
      {/* Color Selection */}
      {renderDropdownField('color', 'Color', getAvailableOptions('color'), !formData.model, true)}
      
      {/* Operating System (from model data) */}
      {renderInputField('operatingSystem', 'Operating System', !formData.model, true, selectedModel?.os)}
      
      {/* RAM Selection */}
      {renderDropdownField('ram', 'RAM', getAvailableOptions('ram'), !formData.model, true)}
      
      {/* Exchange Possible Selection */}
      {renderDropdownField('exchangePossible', 'Exchange Possible', getAvailableOptions('exchangePossible'), !formData.model, false)}
      
      {/* Display Type (from model data) */}
      {renderInputField('displayType', 'Display Type', !formData.model, false, selectedModel?.display)}
      
      {/* Resolution (from model data) */}
      {renderInputField('resolution', 'Resolution', !formData.model, false, selectedModel?.resolution)}
      
      {/* SIM Selection */}
      {renderDropdownField('sim', 'SIM', getAvailableOptions('sim'), !formData.model, false)}
      
      {/* Card Slot (from model data) */}
      {renderInputField('cardSlot', 'Card Slot', !formData.model, false, selectedModel?.card)}
      
      {/* Main Camera (from model data) */}
      {renderInputField('mainCamera', 'Main Camera', !formData.model, false, selectedModel?.maincamera)}
      
      {/* Selfie Camera (from model data) */}
      {renderInputField('selfieCamera', 'Selfie Camera', !formData.model, false, selectedModel?.selfie)}
      
      {/* Battery (from model data) */}
      {renderInputField('battery', 'Battery', !formData.model, false, selectedModel?.battery)}
    </div>
  );
};

export default TabletSpecificationFields;
