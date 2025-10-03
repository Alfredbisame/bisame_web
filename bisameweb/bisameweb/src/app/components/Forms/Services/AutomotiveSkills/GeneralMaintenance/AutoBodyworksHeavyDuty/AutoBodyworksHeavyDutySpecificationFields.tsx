import React, { useState, useEffect } from 'react';
import KeyServiceDropdown from '@/app/services/KeyServices/KeyServiceDropdown';

interface ServiceFormData {
  businessName: string;
  serviceKeywords: string[];
  description: string;
  price: string;
  negotiation: string;
  phone: string;
  name: string;
}

interface AutoBodyworksHeavyDutySpecificationFieldsProps {
  formData: ServiceFormData;
  onInputChange: (field: string, value: string | string[]) => void;
}

const AutoBodyworksHeavyDutySpecificationFields: React.FC<AutoBodyworksHeavyDutySpecificationFieldsProps> = ({ formData, onInputChange }) => {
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
        <div className="text-sm text-[#5f7d95] bg-blue-50 p-3 rounded-md border border-blue-200">
          <p className="font-medium">Select keywords that describe your service</p>
        </div>

        {/* Service Keywords Dropdown */}
        <div className="grid grid-cols-1 gap-4">
          <KeyServiceDropdown
            selectedServices={formData.serviceKeywords || []}
            onServicesChange={(services) => onInputChange('serviceKeywords', services)}
            required={true}
          />
        </div>
      </div>
    </div>
  );
};

export default AutoBodyworksHeavyDutySpecificationFields;



