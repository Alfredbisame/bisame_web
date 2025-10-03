import React from 'react';

interface ShoesCheckboxFormData {
  warranty?: string;
  handmade?: string;
}

interface ShoesCheckboxSectionProps {
  formData: ShoesCheckboxFormData;
  onInputChange: (field: string, value: string) => void;
}

const ShoesCheckboxSection: React.FC<ShoesCheckboxSectionProps> = ({ formData, onInputChange }) => {
  const handleCheckboxChange = (field: string, checked: boolean) => {
    onInputChange(field, checked ? 'yes' : 'no');
  };

  return (
    <div className="space-y-4">
      {/* Checkboxes Row */}
      <div className="flex space-x-12">
        {/* Warranty Checkbox */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={formData.warranty === 'yes'}
            onChange={(e) => handleCheckboxChange('warranty', e.target.checked)}
            className="w-5 h-5 border border-blue-300 rounded-sm text-blue-600 focus:ring-0 focus:ring-offset-0 checked:bg-blue-600 checked:border-blue-600"
          />
          <span className="text-blue-600 font-bold text-sm">Yes</span>
        </div>

        {/* Handmade Checkbox */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={formData.handmade === 'yes'}
            onChange={(e) => handleCheckboxChange('handmade', e.target.checked)}
            className="w-5 h-5 border border-blue-300 rounded-sm text-blue-600 focus:ring-0 focus:ring-offset-0 checked:bg-blue-600 checked:border-blue-600"
          />
          <span className="text-blue-600 font-bold text-sm">Yes</span>
        </div>
      </div>

      {/* Labels Row */}
      <div className="flex space-x-12 text-black font-bold text-sm">
        <div>Warranty</div>
        <div>Handmade</div>
      </div>
    </div>
  );
};

export default ShoesCheckboxSection;
