import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { WatchesFormData } from './types';
import { useWatchesData } from './useWatchesData';

interface WatchesSpecificationFieldsProps {
  formData: WatchesFormData;
  onInputChange: (field: keyof WatchesFormData, value: string) => void;
}

const WatchesSpecificationFields: React.FC<WatchesSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, errorMessage } = useWatchesData();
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (openDropdown) {
        const items = Array.from(dropdownRef.current?.querySelectorAll('[role="option"]') || []);
        if (items.length === 0) return;

        const activeElement = document.activeElement;
        const currentIndex = items.findIndex(item => item === activeElement);

        if (e.key === 'Escape') {
          setOpenDropdown(null);
          const button = dropdownRef.current?.querySelector(`button[aria-expanded="true"]`);
          (button as HTMLElement)?.focus();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          const nextIndex = currentIndex >= 0 && currentIndex < items.length - 1 ? currentIndex + 1 : 0;
          (items[nextIndex] as HTMLElement)?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
          (items[prevIndex] as HTMLElement)?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const handleTitleChange = (value: string) => {
    if (value.length <= 60) {
      onInputChange('title', value);
      setTitleCount(value.length);
    }
  };

  const handleDropdownToggle = (field: string) => {
    setOpenDropdown(openDropdown === field ? null : field);
  };

  const handleOptionSelect = (field: keyof WatchesFormData, value: string) => {
    onInputChange(field, value);
    setOpenDropdown(null);
  };

  const renderDropdownField = (field: keyof WatchesFormData, label: string, options: string[], required: boolean) => (
    <div key={field} className="relative">
      <button
        type="button"
        onClick={() => handleDropdownToggle(field as string)}
        className={`w-full border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 border-blue-300 text-[#5f7d95] bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer`}
        aria-label={`Select ${label}`}
        aria-haspopup="listbox"
        aria-expanded={openDropdown === field}
      >
        <span className={formData[field] ? 'text-[#5f7d95]' : 'text-[#5f7d95]'}>
          {formData[field] || `${label}${required ? '*' : ''}`}
        </span>
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform ${openDropdown === field ? 'rotate-180' : ''} text-[#7a9db9]'`}
        />
      </button>
      {openDropdown === field && options.length > 0 && (
        <div
          className="absolute z-10 w-full mt-1 bg-white border border-blue-300 rounded-md shadow-lg max-h-60 overflow-y-auto"
          role="listbox"
          aria-label={`${label} options`}
        >
          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleOptionSelect(field, option)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOptionSelect(field, option);
                }
              }}
              className="w-full px-4 py-2 text-left hover:bg-orange-50 hover:text-orange-700 transition-colors duration-150 focus:bg-orange-100 focus:outline-none"
              role="option"
              aria-selected={formData[field] === option}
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
        <p className="text-red-700">Error loading watches data: {errorMessage}</p>
        <p className="text-sm text-gray-600 mt-2">Please check API configuration and try again.</p>
      </div>
    );
  }

  if (!data && !isLoading && !isError) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p className="text-yellow-700">No watches data available. Please check API configuration.</p>
      </div>
    );
  }

  // Extract options from API data
  const genders = data?.gender?.map(g => g.gender) || [];
  const brands = data?.brand?.map(b => b.brand.trim()) || [];
  const displays = data?.display?.map(d => d.display) || [];
  const conditions = data?.condition?.map(c => c.condition) || [];
  const materials = data?.material?.map(m => m.material) || [];
  const exchanges = data?.exchange?.map(e => e.exchange) || [];

  return (
    <div ref={dropdownRef} className="space-y-6">
      {/* Title Input with Counter */}
      <div className="relative">
        <input
          type="text"
          maxLength={60}
          id="title"
          name="title"
          placeholder="Title*"
          value={formData.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full rounded-md border border-blue-300 bg-white py-4 px-5 text-[#5f7d95] text-base placeholder-[#5f7d95] focus:outline-none focus:ring-2 focus:ring-[#7a9db9] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
        />
        <div 
          className="absolute top-1 right-3 text-xs text-[#7a9db9] font-normal select-none"
          aria-hidden="true"
        >
          {titleCount} / 60
        </div>
      </div>

      {/* Specification Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderDropdownField('gender', 'Gender', genders, true)}
        {renderDropdownField('brand', 'Brand', brands, true)}
        {renderDropdownField('display', 'Display', displays, true)}
        {renderDropdownField('condition', 'Condition', conditions, true)}
        {renderDropdownField('material', 'Band Material', materials, true)}
        {renderDropdownField('exchange', 'Exchange Possible', exchanges, false)}
      </div>
    </div>
  );
};

export default WatchesSpecificationFields;

