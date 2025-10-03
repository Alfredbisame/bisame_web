import React from 'react';

interface ClothingFormData {
  madeInGhana?: string;
  handmade?: string;
  warranty?: string;
}

interface ClothingCheckboxSectionProps {
  formData: ClothingFormData;
  onInputChange: (field: string, value: string) => void;
}

const ClothingCheckboxSection: React.FC<ClothingCheckboxSectionProps> = ({ formData, onInputChange }) => {
  const handleCheckboxChange = (field: string, checked: boolean) => {
    onInputChange(field, checked ? 'yes' : 'no');
  };

  return (
    <div className="flex space-x-10">
      {/* Made in Ghana Checkbox */}
      <div className="flex items-center space-x-2">
        <p className="font-semibold text-[#1a1a1a]">Made in Ghana</p>
        <label className="inline-flex items-center space-x-2 text-[#1a1a1a] text-base font-normal cursor-pointer">
          <input
            type="checkbox"
            checked={formData.madeInGhana === 'yes'}
            onChange={(e) => handleCheckboxChange('madeInGhana', e.target.checked)}
            className="form-checkbox h-5 w-5 text-[#7ea3b4] border border-blue-300 rounded-sm focus:ring-0 focus:ring-offset-0 checked:bg-[#7ea3b4] checked:border-[#7ea3b4]"
          />
          <span>Yes</span>
        </label>
      </div>

      {/* Handmade Checkbox */}
      <div className="flex items-center space-x-2">
        <p className="font-semibold text-[#1a1a1a]">Handmade</p>
        <label className="inline-flex items-center space-x-2 text-[#1a1a1a] text-base font-normal cursor-pointer">
          <input
            type="checkbox"
            checked={formData.handmade === 'yes'}
            onChange={(e) => handleCheckboxChange('handmade', e.target.checked)}
            className="form-checkbox h-5 w-5 text-[#7ea3b4] border border-blue-300 rounded-sm focus:ring-0 focus:ring-offset-0 checked:bg-[#7ea3b4] checked:border-[#7ea3b4]"
          />
          <span>Yes</span>
        </label>
      </div>

      {/* Warranty Checkbox */}
      <div className="flex items-center space-x-2">
        <p className="font-semibold text-[#1a1a1a]">Warranty</p>
        <label className="inline-flex items-center space-x-2 text-[#1a1a1a] text-base font-normal cursor-pointer">
          <input
            type="checkbox"
            checked={formData.warranty === 'yes'}
            onChange={(e) => handleCheckboxChange('warranty', e.target.checked)}
            className="form-checkbox h-5 w-5 text-[#7ea3b4] border border-blue-300 rounded-sm focus:ring-0 focus:ring-offset-0 checked:bg-[#7ea3b4] checked:border-[#7ea3b4]"
          />
          <span>Yes</span>
        </label>
      </div>
    </div>
  );
};

export default ClothingCheckboxSection;
