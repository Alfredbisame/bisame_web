"use client";
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useLaptopComputersData } from './useLaptopComputersData';
import {
  LaptopComputersFormData,
  LaptopComputerAttributes
} from './types';

interface SpecificationFieldsProps {
  formData: LaptopComputersFormData;
  onInputChange: (field: keyof LaptopComputersFormData, value: string) => void;
}

const SpecificationFields: React.FC<SpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useLaptopComputersData();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // Use refs to track previous values
  const prevTypeRef = useRef(formData.type);
  const prevBrandRef = useRef(formData.brand);
  const prevModelRef = useRef(formData.model);
  const prevSubtypeRef = useRef(formData.subtype);

  // Handle cascading resets when parent fields change
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const prevType = prevTypeRef.current;
    const prevBrand = prevBrandRef.current;
    const prevModel = prevModelRef.current;
    
    // Update refs with current values
    prevTypeRef.current = formData.type;
    prevBrandRef.current = formData.brand;
    prevModelRef.current = formData.model;
    prevSubtypeRef.current = formData.subtype;
    
    // If type changed and is now empty or different
    if (prevType && (prevType !== formData.type)) {
      // Reset child fields
      if (formData.brand) onInputChange('brand', '');
      if (formData.model) onInputChange('model', '');
      if (formData.subtype) onInputChange('subtype', '');
    }
    // If brand changed and is now empty or different
    else if (prevBrand && (prevBrand !== formData.brand)) {
      // Reset child fields
      if (formData.model) onInputChange('model', '');
      if (formData.subtype) onInputChange('subtype', '');
    }
    // If model changed and is now empty or different
    else if (prevModel && (prevModel !== formData.model)) {
      // Reset child fields
      if (formData.subtype) onInputChange('subtype', '');
    }
  }, [formData.type, formData.brand, formData.model, formData.subtype]);
  // Note: onInputChange is intentionally omitted from the dependency array
  // to prevent infinite loops, as it would cause the effect to run on every render

  // Extract top-level types
  const types = data?.types?.map(t => t.type) || [];
  // Find selected type object
  const selectedTypeObj = data?.types?.find(t => t.type === formData.type);
  // Determine which sub-object to use (Computer, laptop, server)
  let subObj: LaptopComputerAttributes | null = null;
  if (selectedTypeObj) {
    if (selectedTypeObj.Computer) subObj = selectedTypeObj.Computer;
    if (selectedTypeObj.laptop) subObj = selectedTypeObj.laptop;
    if (selectedTypeObj.server) subObj = selectedTypeObj.server;
  }
  // Helper function to extract array of values from subObj property
  const getOptionsArray = (
    property: keyof LaptopComputerAttributes
  ): string[] => {
    if (!subObj || !subObj[property]) return [];
    
    // Type-safe way to extract values from different array types
    switch (property) {
      case 'brand':
        return subObj.brand?.map(item => item.brand) || [];
      case 'subtype':
        return subObj.subtype?.map(item => item.subtype) || [];
      case 'processor':
        return subObj.processor?.map(item => item.processor) || [];
      case 'cores':
        return subObj.cores?.map(item => item.cores) || [];
      case 'ram':
        return subObj.ram?.map(item => item.ram) || [];
      case 'storagecapacity':
        return subObj.storagecapacity?.map(item => item.storage) || [];
      case 'storagetype':
        return subObj.storagetype?.map(item => item.storagetype) || [];
      case 'displaysize':
        return subObj.displaysize?.map(item => item.displaysize) || [];
      case 'graphicscard':
        return subObj.graphicscard?.map(item => item.graphicscard) || [];
      case 'graphicscardmemory':
        return subObj.graphicscardmemory?.map(item => item.memory) || [];
      case 'os':
        return subObj.os?.map(item => item.os) || [];
      case 'color':
        return subObj.color?.map(item => item.color) || [];
      case 'exchange':
        return subObj.exchange?.map(item => item.exchange) || [];
      case 'condition':
        return subObj.condition?.map(item => item.condition) || [];
      default:
        return [];
    }
  };

  // Brand options
  const brands = getOptionsArray('brand');
  
  // Find selected brand object for models
  const selectedBrandObj = subObj?.brand?.find(b => b.brand === formData.brand);
  const models = selectedBrandObj?.model?.map(m => m.model) || [];
  
  // Other options using the helper function
  const subtypes = getOptionsArray('subtype');
  const processors = getOptionsArray('processor');
  const cores = getOptionsArray('cores');
  const rams = getOptionsArray('ram');
  const storagecapacities = getOptionsArray('storagecapacity');
  const storagetypes = getOptionsArray('storagetype');
  const displaysizes = getOptionsArray('displaysize');
  const graphicscards = getOptionsArray('graphicscard');
  const graphicscardmemories = getOptionsArray('graphicscardmemory');
  const oss = getOptionsArray('os');
  const colors = getOptionsArray('color');
  const exchanges = getOptionsArray('exchange');
  const conditions = getOptionsArray('condition');

  const renderDropdownField = (field: keyof LaptopComputersFormData, label: string, options: string[], required: boolean, disabled?: boolean) => (
    <div key={field} className={`relative`}>
      <button
        type="button"
        onClick={() => !disabled && setOpenDropdown(openDropdown === field ? null : field)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 ${disabled ? 'text-blue-200 bg-blue-50 cursor-not-allowed' : 'text-[#7a9bbd] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer'}`}
        aria-label={`Select ${label}`}
        disabled={disabled}
      >
        <span className={formData[field] ? 'text-[#7a9bbd]' : 'text-[#7a9bbd]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} ${disabled ? 'text-blue-200' : 'text-[#7a9bbd]'}`} 
        />
      </button>
      {openDropdown === field && options.length > 0 && !disabled && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => { onInputChange(field, option); setOpenDropdown(null); }}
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
        <p className="text-red-700">Error loading laptop computer data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No laptop computer data available. Please check API configuration.</p>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className="space-y-6">
      <h2 className="text-xl font-semibold text-blue-700 mb-4">Computer Specifications</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('type', 'Type', types, true)}
        {renderDropdownField('brand', 'Brand', brands, true, !formData.type)}
        {renderDropdownField('model', 'Model', models, true, !formData.brand)}
        {renderDropdownField('subtype', 'Subtype', subtypes, true, !formData.model)}
        {renderDropdownField('condition', 'Condition', conditions, true)}
        {renderDropdownField('processor', 'Processor', processors, true)}
        {renderDropdownField('cores', 'Number of Cores', cores, false)}
        {renderDropdownField('ram', 'RAM', rams, true)}
        {renderDropdownField('storagecapacity', 'Storage Capacity', storagecapacities, true)}
        {renderDropdownField('storagetype', 'Storage Type', storagetypes, true)}
        {renderDropdownField('displaysize', 'Display Size', displaysizes, true)}
        {renderDropdownField('graphicscard', 'Graphics Card', graphicscards, false)}
        {renderDropdownField('graphicscardmemory', 'Graphics Card Memory', graphicscardmemories, false)}
        {renderDropdownField('os', 'Operating System', oss, true)}
        {renderDropdownField('color', 'Color', colors, true)}
        {renderDropdownField('exchange', 'Exchange Possible', exchanges, false)}
      </div>
    </div>
  );
};

export default SpecificationFields;
