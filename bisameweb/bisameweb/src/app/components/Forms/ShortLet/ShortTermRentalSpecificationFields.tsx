import React, { useState, useEffect } from 'react';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface ShortTermRentalFormData {
  title?: string;
  address?: string;
  propertyType?: string;
  totalRooms?: string;
  bedrooms?: string;
  bathrooms?: string;
  facilities?: string;
  parking?: string;
  smoking?: string;
  parties?: string;
}

interface ShortTermRentalSpecificationFieldsProps {
  formData: ShortTermRentalFormData;
  onInputChange: (field: string, value: string) => void;
}

const ShortTermRentalSpecificationFields: React.FC<ShortTermRentalSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const [titleCount, setTitleCount] = useState(0);
  const [addressCount, setAddressCount] = useState(0);

  useEffect(() => {
    setTitleCount(formData.title?.length || 0);
  }, [formData.title]);

  useEffect(() => {
    setAddressCount(formData.address?.length || 0);
  }, [formData.address]);

  const handleTitleChange = (value: string) => {
    if (value.length <= 60) {
      onInputChange('title', value);
      setTitleCount(value.length);
    }
  };

  const handleAddressChange = (value: string) => {
    if (value.length <= 50) {
      onInputChange('address', value);
      setAddressCount(value.length);
    }
  };

  return (
    <div className="space-y-6">
      {/* Custom Styles for Scrollbar */}
      <style jsx>{`
        textarea::-webkit-scrollbar {
          width: 0px;
          background: transparent;
        }
      `}</style>

      {/* Title Field */}
      <div className="relative">
        <textarea
          maxLength={60}
          rows={2}
          placeholder="Title*"
          value={formData.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 pt-3 pb-2 resize-none text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-label="Title"
          aria-required="true"
        />
        <div
          className="absolute top-1 right-3 text-xs text-[#7a9dbd] font-normal select-none"
          aria-hidden="true"
        >
          {titleCount} / 60
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Address Field */}
        <div className="relative">
          <textarea
            maxLength={50}
            rows={1}
            placeholder="Address"
            value={formData.address}
            onChange={(e) => handleAddressChange(e.target.value)}
            className="w-full border border-blue-300 rounded-md px-4 py-3 resize-none text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
            aria-label="Address"
          />
          <div
            className="absolute top-1 right-3 text-xs text-[#7a9dbd] font-normal select-none"
            aria-hidden="true"
          >
            {addressCount} / 50
          </div>
        </div>

        {/* Property Type Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Property Type"
        >
          <input
            type="text"
            placeholder="Property Type*"
            value={formData.propertyType}
            onChange={(e) => onInputChange('propertyType', e.target.value)}
            className="w-full bg-transparent placeholder-[#7a9dbd] focus:outline-none text-[#7a9dbd] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7a9dbd]" />
        </button>

        {/* Total Rooms Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Total Rooms"
        >
          <input
            type="text"
            placeholder="Total Rooms*"
            value={formData.totalRooms}
            onChange={(e) => onInputChange('totalRooms', e.target.value)}
            className="w-full bg-transparent placeholder-[#7a9dbd] focus:outline-none text-[#7a9dbd] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7a9dbd]" />
        </button>

        {/* Bedrooms Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Bedrooms"
        >
          <input
            type="text"
            placeholder="Bedrooms*"
            value={formData.bedrooms}
            onChange={(e) => onInputChange('bedrooms', e.target.value)}
            className="w-full bg-transparent placeholder-[#7a9dbd] focus:outline-none text-[#7a9dbd] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7a9dbd]" />
        </button>

        {/* Bathrooms Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Bathrooms"
        >
          <input
            type="text"
            placeholder="Bathrooms*"
            value={formData.bathrooms}
            onChange={(e) => onInputChange('bathrooms', e.target.value)}
            className="w-full bg-transparent placeholder-[#7a9dbd] focus:outline-none text-[#7a9dbd] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7a9dbd]" />
        </button>

        {/* Facilities Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Facilities"
        >
          <input
            type="text"
            placeholder="Facilities"
            value={formData.facilities}
            onChange={(e) => onInputChange('facilities', e.target.value)}
            className="w-full bg-transparent placeholder-[#7a9dbd] focus:outline-none text-[#7a9dbd] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7a9dbd]" />
        </button>
      </div>

      {/* Parking Space Section */}
      <fieldset className="space-y-3">
        <legend className="font-bold text-[#1f2937]">Parking Space</legend>
        <div className="flex items-center space-x-6 text-[#7a9dbd] text-base font-normal">
          <div className="flex items-center space-x-3">
            <input
              type="radio"
              id="parking-yes"
              name="parking"
              value="yes"
              checked={formData.parking === 'yes'}
              onChange={(e) => onInputChange('parking', e.target.value)}
              className="w-4 h-4"
            />
            <label htmlFor="parking-yes" className="cursor-pointer">Yes</label>
          </div>
          <div className="flex items-center space-x-3">
            <input
              type="radio"
              id="parking-no"
              name="parking"
              value="no"
              checked={formData.parking === 'no'}
              onChange={(e) => onInputChange('parking', e.target.value)}
              className="w-4 h-4"
            />
            <label htmlFor="parking-no" className="cursor-pointer">No</label>
          </div>
        </div>
      </fieldset>

      {/* Additional Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Smoking Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Smoking"
        >
          <input
            type="text"
            placeholder="Smoking"
            value={formData.smoking}
            onChange={(e) => onInputChange('smoking', e.target.value)}
            className="w-full bg-transparent placeholder-[#7a9dbd] focus:outline-none text-[#7a9dbd] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7a9dbd]" />
        </button>

        {/* Parties Dropdown */}
        <button
          type="button"
          onClick={() => {/* Handle dropdown click */}}
          className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9dbd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#7a9dbd] hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Parties"
        >
          <input
            type="text"
            placeholder="Parties"
            value={formData.parties}
            onChange={(e) => onInputChange('parties', e.target.value)}
            className="w-full bg-transparent placeholder-[#7a9dbd] focus:outline-none text-[#7a9dbd] cursor-pointer"
            readOnly
          />
          <ChevronRightIcon className="w-4 h-4 text-[#7a9dbd]" />
        </button>
      </div>
    </div>
  );
};

export default ShortTermRentalSpecificationFields;
