import React, { useState, useEffect } from 'react';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface MusicEquipmentFormData {
  title?: string;
  brand?: string;
  type?: string;
  condition?: string;
  exchangePossible?: string;
}

interface MusicSpecificationFieldsProps {
  formData: MusicEquipmentFormData;
  onInputChange: (field: string, value: string) => void;
}

const MusicSpecificationFields: React.FC<MusicSpecificationFieldsProps> = ({ formData, onInputChange }) => {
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

  const specifications = [
    { key: 'brand', label: 'Brand', required: true },
    { key: 'type', label: 'Type', required: true },
    { key: 'condition', label: 'Condition', required: true },
    { key: 'exchangePossible', label: 'Exchange Possible', required: false },
  ];

  return (
    <div className="space-y-6">
      {/* Title Field */}
      <div className="relative">
        <input
          type="text"
          maxLength={60}
          id="title"
          name="title"
          placeholder="Title*"
          value={formData.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full border border-[#7ea1b6] rounded-md px-4 py-3 text-[#7ea1b6] text-base placeholder-[#7ea1b6] focus:outline-none focus:ring-1 focus:ring-[#7ea1b6] hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-describedby="title-count"
        />
        <div
          id="title-count"
          className="absolute top-1 right-3 text-xs text-[#7ea1b6] font-normal select-none"
        >
          {titleCount} / 60
        </div>
      </div>

      {/* Specification Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {specifications.map((spec) => (
          <label
            key={spec.key}
            htmlFor={spec.key}
            className="flex justify-between items-center w-full border border-[#7ea1b6] rounded-md px-4 py-4 text-[#7ea1b6] text-base font-normal focus:outline-none cursor-pointer hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
            aria-label={`Select ${spec.label}`}
          >
            <input
              type="text"
              id={spec.key}
              name={spec.key}
              placeholder={`${spec.label}${spec.required ? '*' : ''}`}
              value={formData[spec.key as keyof MusicEquipmentFormData]}
              onChange={(e) => onInputChange(spec.key, e.target.value)}
              className="w-full bg-transparent focus:outline-none placeholder-[#7ea1b6] text-[#7ea1b6]"
              aria-required={spec.required}
            />
            <ChevronRightIcon className="w-4 h-4 text-[#7ea1b6]" />
          </label>
        ))}
      </div>
    </div>
  );
};

export default MusicSpecificationFields;
