import React, { useState, useEffect } from 'react';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface EventCentersFormData {
  title?: string;
  propertyAddress?: string;
  type?: string;
  capacity?: string;
  duration?: string;
  facilities?: string;
}

interface EventCentersSpecificationFieldsProps {
  formData: EventCentersFormData;
  onInputChange: (field: string, value: string) => void;
}

const EventCentersSpecificationFields: React.FC<EventCentersSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const [titleCount, setTitleCount] = useState(0);

  useEffect(() => {
    setTitleCount(formData.title?.length || 0);
  }, [formData.title]);

  const handleTitleChange = (value: string) => {
    if (value.length <= 60) {
      onInputChange('title', value);
      setTitleCount(value.length);
    }
  };

  const handleAddressChange = (value: string) => {
    if (value.length <= 50) {
      onInputChange('propertyAddress', value);
    }
  };

  return (
    <div className="space-y-4">
      {/* Title Field */}
      <div className="relative">
        <textarea
          maxLength={60}
          rows={2}
          placeholder="Title*"
          value={formData.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 resize-none text-[#7ea3b6] text-base placeholder-[#7ea3b6] focus:outline-none hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
          aria-describedby="title-counter"
        />
        <div
          id="title-counter"
          className="absolute top-2 right-3 text-xs text-[#7ea3b6] select-none"
        >
          {titleCount} / 60
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Property Address Input */}
        <input
          type="text"
          maxLength={50}
          placeholder="Property Address"
          value={formData.propertyAddress}
          onChange={(e) => handleAddressChange(e.target.value)}
          className="border border-blue-300 rounded-md px-4 py-3 text-[#7ea3b6] text-base placeholder-[#7ea3b6] focus:outline-none hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />

        {/* Type Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center border border-blue-300 rounded-md px-4 py-3 w-full text-[#7ea3b6] text-base hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-haspopup="listbox"
        >
          <input
            type="text"
            placeholder="Type*"
            value={formData.type}
            onChange={(e) => onInputChange('type', e.target.value)}
            className="w-full bg-transparent placeholder-[#7ea3b6] focus:outline-none text-[#7ea3b6] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7ea3b6]" />
        </button>

        {/* Capacity Input */}
        <input
          type="text"
          placeholder="Capacity (guests)"
          value={formData.capacity}
          onChange={(e) => onInputChange('capacity', e.target.value)}
          className="border border-blue-300 rounded-md px-4 py-3 text-[#7ea3b6] text-base placeholder-[#7ea3b6] focus:outline-none hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
        />

        {/* Duration Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center border border-blue-300 rounded-md px-4 py-3 w-full text-[#7ea3b6] text-base hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-haspopup="listbox"
        >
          <input
            type="text"
            placeholder="Duration"
            value={formData.duration}
            onChange={(e) => onInputChange('duration', e.target.value)}
            className="w-full bg-transparent placeholder-[#7ea3b6] focus:outline-none text-[#7ea3b6] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7ea3b6]" />
        </button>

        {/* Facilities Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center border border-blue-300 rounded-md px-4 py-3 w-full md:col-span-1 text-[#7ea3b6] text-base hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-haspopup="listbox"
        >
          <input
            type="text"
            placeholder="Facilities"
            value={formData.facilities}
            onChange={(e) => onInputChange('facilities', e.target.value)}
            className="w-full bg-transparent placeholder-[#7ea3b6] focus:outline-none text-[#7ea3b6] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7ea3b6]" />
        </button>
      </div>
    </div>
  );
};

export default EventCentersSpecificationFields;
