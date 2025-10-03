import React from 'react';

interface WeddingWearCheckboxFormData {
  handmade?: string;
  madeInGhana?: string;
  warranty?: string;
}

interface WeddingWearCheckboxSectionProps {
  formData: WeddingWearCheckboxFormData;
  onInputChange: (field: string, value: string) => void;
}

const WeddingWearCheckboxSection: React.FC<WeddingWearCheckboxSectionProps> = ({ formData, onInputChange }) => {
  const handleCheckboxChange = (field: string, checked: boolean) => {
    onInputChange(field, checked ? 'yes' : 'no');
  };

  return (
    <div className="flex space-x-10">
      {/* Handmade Checkbox */}
      <div>
        <label className="font-semibold text-[#1a1a1a] block mb-1">
          Handmade
        </label>
        <label className="inline-flex items-center gap-2 text-[#1a1a1a] font-normal cursor-pointer">
          <input
            type="checkbox"
            checked={formData.handmade === 'yes'}
            onChange={(e) => handleCheckboxChange('handmade', e.target.checked)}
            className="w-5 h-5 border border-[#7a9dbd] rounded-sm text-[#7a9dbd] focus:ring-0 focus:ring-offset-0 checked:bg-[#7a9dbd] checked:border-[#7a9dbd]"
          />
          Yes
        </label>
      </div>

      {/* Made in Ghana Checkbox */}
      <div>
        <label className="font-semibold text-[#1a1a1a] block mb-1">
          Made in Ghana
        </label>
        <label className="inline-flex items-center gap-2 text-[#1a1a1a] font-normal cursor-pointer">
          <input
            type="checkbox"
            checked={formData.madeInGhana === 'yes'}
            onChange={(e) => handleCheckboxChange('madeInGhana', e.target.checked)}
            className="w-5 h-5 border border-[#7a9dbd] rounded-sm text-[#7a9dbd] focus:ring-0 focus:ring-offset-0 checked:bg-[#7a9dbd] checked:border-[#7a9dbd]"
          />
          Yes
        </label>
      </div>

      {/* Warranty Checkbox */}
      <div>
        <label className="font-semibold text-[#1a1a1a] block mb-1">
          Warranty
        </label>
        <label className="inline-flex items-center gap-2 text-[#1a1a1a] font-normal cursor-pointer">
          <input
            type="checkbox"
            checked={formData.warranty === 'yes'}
            onChange={(e) => handleCheckboxChange('warranty', e.target.checked)}
            className="w-5 h-5 border border-[#7a9dbd] rounded-sm text-[#7a9dbd] focus:ring-0 focus:ring-offset-0 checked:bg-[#7a9dbd] checked:border-[#7a9dbd]"
          />
          Yes
        </label>
      </div>
    </div>
  );
};

export default WeddingWearCheckboxSection;