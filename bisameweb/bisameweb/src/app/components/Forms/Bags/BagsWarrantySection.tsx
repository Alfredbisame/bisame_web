import React from 'react';

interface BagsFormData {
  warranty?: string;
}

interface BagsWarrantySectionProps {
  formData: BagsFormData;
  onInputChange: (field: string, value: string) => void;
}

const BagsWarrantySection: React.FC<BagsWarrantySectionProps> = ({ formData, onInputChange }) => {
  const handleCheckboxChange = (checked: boolean) => {
    onInputChange('warranty', checked ? 'yes' : 'no');
  };

  return (
    <div>
      <label 
        htmlFor="warranty" 
        className="font-semibold text-[#3b4a5a] text-base cursor-pointer select-none"
      >
        Warranty
      </label>
      <div className="mt-1 flex items-center space-x-2">
        <input
          type="checkbox"
          id="warranty"
          name="warranty"
          checked={formData.warranty === 'yes'}
          onChange={(e) => handleCheckboxChange(e.target.checked)}
          className="w-5 h-5 border border-blue-300 rounded-sm text-[#6b8ba2] focus:ring-blue-300 focus:ring-1 focus:ring-offset-0 checked:bg-[#6b8ba2] checked:border-[#6b8ba2]"
        />
        <label 
          htmlFor="warranty" 
          className="text-[#6b8ba2] text-base cursor-pointer select-none"
        >
          Yes
        </label>
      </div>
    </div>
  );
};

export default BagsWarrantySection;
