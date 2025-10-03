import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { usePrinterScannerData } from './usePrinterScannerData';
import { PrinterScannerFormData } from './types';

interface PrinterScannerSpecificationFieldsProps {
  formData: PrinterScannerFormData;
  onInputChange: (field: keyof PrinterScannerFormData, value: any) => void;
}

const PrinterScannerSpecificationFields: React.FC<PrinterScannerSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = usePrinterScannerData();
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

  const handleOptionSelect = (field: keyof PrinterScannerFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  // Multi-select for supportedPaperSize
  const handlePaperSizeToggle = (size: string) => {
    const current = formData.supportedPaperSize || [];
    if (current.includes(size)) {
      onInputChange('supportedPaperSize', current.filter((s: string) => s !== size));
    } else {
      onInputChange('supportedPaperSize', [...current, size]);
    }
  };

  // Extract options from API data
  const brands = data?.printerbrand?.map(b => b.brand) || [];
  const types = data?.types?.map(t => t.type) || [];
  const models = (() => {
    const selectedBrand = data?.printerbrand?.find(b => b.brand === formData.brand);
    return selectedBrand?.model?.map(m => m.model) || [];
  })();
  const conditions = data?.condition?.map(c => c.condition) || [];
  const paperSizes = data?.papersize?.map(p => p.name) || [];
  const exchanges = data?.exchange?.map(e => e.exchange) || [];

  const renderDropdownField = (field: keyof PrinterScannerFormData, label: string, options: string[], required: boolean, colSpan?: string, readOnly?: boolean) => (
    <div key={field} className={`relative ${colSpan || ''}`}>
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7a9dbd] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
        disabled={readOnly}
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

  // Multi-select dropdown for supportedPaperSize
  const renderPaperSizeDropdown = () => (
    <div key="supportedPaperSize" className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle('supportedPaperSize')}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#7a9dbd] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer min-h-[48px]`}
        aria-label="Select Supported Paper Size"
        style={{ minHeight: '48px' }}
      >
        <span className="flex flex-nowrap gap-1 items-center max-w-full overflow-hidden">
          {formData.supportedPaperSize && formData.supportedPaperSize.length > 0 ? (
            <>
              {formData.supportedPaperSize.slice(0, 2).map((size, idx) => (
                <span
                  key={size}
                  className="flex items-center bg-orange-100 text-orange-700 border border-orange-300 rounded-full px-2 py-0.5 text-xs mr-1 whitespace-nowrap max-w-[90px] overflow-hidden text-ellipsis"
                  style={{ maxWidth: '90px' }}
                >
                  <span className="truncate">{size}</span>
                  <span
                    onClick={e => { e.stopPropagation(); handlePaperSizeToggle(size); }}
                    className="ml-1 text-orange-500 hover:text-orange-700 cursor-pointer flex items-center"
                    tabIndex={0}
                    aria-label={`Remove ${size}`}
                    role="button"
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handlePaperSizeToggle(size); } }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </span>
                </span>
              ))}
              {formData.supportedPaperSize.length > 2 && (
                <span className="text-xs text-[#7a9dbd] whitespace-nowrap">+{formData.supportedPaperSize.length - 2} more</span>
              )}
            </>
          ) : (
            <span className="text-[#7a9dbd]">Supported Paper Size</span>
          )}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform ${openDropdown === 'supportedPaperSize' ? 'rotate-180' : ''} text-[#7a9dbd]'`} 
        />
      </button>
      {openDropdown === 'supportedPaperSize' && paperSizes.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {paperSizes.map((size, idx) => (
            <label key={size} className="flex items-center px-4 py-2 hover:bg-orange-50 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.supportedPaperSize && formData.supportedPaperSize.includes(size)}
                onChange={() => handlePaperSizeToggle(size)}
                className="mr-2 accent-orange-500"
              />
              <span className="text-[#7a9dbd]">{size}</span>
            </label>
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
        <p className="text-red-700">Error loading printers and scanners data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No printers and scanners data available. Please check API configuration.</p>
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
          <input
            type="text"
            maxLength={20}
            placeholder="Model*"
            value={formData.model || ''}
            onChange={(e) => handleModelChange(e.target.value)}
            className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] placeholder-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
            aria-required="true"
          />
          <div className="absolute top-1 right-3 text-xs text-[#7a9dbd] select-none">
            {modelCount} / 20
          </div>
        </div>
        {renderDropdownField('condition', 'Condition', conditions, true)}
      </div>
      {/* Third Row - Additional Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderPaperSizeDropdown()}
        {renderDropdownField('exchangePossible', 'Exchange Possible', exchanges, false)}
      </div>
    </div>
  );
};

export default PrinterScannerSpecificationFields;
