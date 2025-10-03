import React, { useState, useEffect } from 'react';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface StonesQuaryDustSandBlocksFormData {
  businessName?: string;
  serviceKeywords?: string;
  [key: string]: string | undefined;
}

interface StonesQuaryDustSandBlocksSpecificationFieldsProps {
  formData: StonesQuaryDustSandBlocksFormData;
  onInputChange: (field: string, value: string) => void;
}

const StonesQuaryDustSandBlocksSpecificationFields: React.FC<StonesQuaryDustSandBlocksSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const [businessNameCount, setBusinessNameCount] = useState(0);

  useEffect(() => {
    setBusinessNameCount(formData.businessName?.length || 0);
  }, [formData.businessName]);

  const handleBusinessNameChange = (value: string) => {
    if (value.length <= 60) {
      onInputChange('businessName', value);
      setBusinessNameCount(value.length);
    }
  };

  const specifications = [
    { key: 'serviceKeywords', label: 'Service Keywords*', required: true },
  ];

  return (
    <div className="space-y-6">
      {/* Business Name Input with Counter */}
      <div className="relative">
        <input
          type="text"
          maxLength={60}
          placeholder="Business Name*"
          value={formData.businessName}
          onChange={(e) => handleBusinessNameChange(e.target.value)}
          className="w-full border border-blue-300 rounded-md px-4 py-3 text-[#7a9ebd] placeholder-[#7a9ebd] focus:outline-none focus:ring-1 focus:ring-blue-300 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
          aria-required="true"
        />
        <div 
          className="absolute top-2 right-3 text-xs text-[#7a9ebd] select-none"
          aria-live="polite"
        >
          {businessNameCount} / 60
        </div>
      </div>

      {/* Service Keywords Section with Description */}
      <div className="space-y-3">
        {/* Description/Instruction */}
        <div className="text-md text-blue-600">
          <p className="font-medium">Select keywords that describe your stones/quary dust/sand/blocks service</p>
        </div>

        {/* Specification Fields Grid */}
        <div className="grid grid-cols-1 gap-4">
          {specifications.map((spec) => (
            <button
              key={spec.key}
              type="button"
              onClick={() => {/* Handle dropdown click */}}
              className="flex justify-between items-center w-full border border-blue-300 rounded-md px-4 py-4 text-[#7a9ebd] text-base font-normal focus:outline-none focus:ring-1 focus:ring-blue-300 hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
              aria-label={`Select ${spec.label.replace('*', '')}`}
            >
              <span className={formData[spec.key] ? 'text-[#7a9ebd]' : 'text-[#7a9ebd]'}>
                {formData[spec.key] || spec.label}
              </span>
              <ChevronRightIcon className="w-4 h-4 text-[#7a9ebd]" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StonesQuaryDustSandBlocksSpecificationFields;
