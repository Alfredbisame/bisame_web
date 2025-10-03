import React from 'react';

interface CarDescriptionFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const CarDescriptionField: React.FC<CarDescriptionFieldProps> = ({ value, onChange }) => {
  const maxLength = 850;

  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold text-[#7ea3b8]">Description</h2>
      <div className="relative">
        <textarea
          rows={4}
          maxLength={maxLength}
          placeholder="Describe your car in detail..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-[#7ea3b8] rounded-lg p-4 text-[#7ea3b8] text-base resize-none focus:outline-none focus:ring-2 focus:ring-[#6b94aa] focus:border-[#6b94aa] transition-all duration-200 bg-[#f8fafb]/30"
          aria-label="Car description"
        />
        <div
          className="absolute bottom-3 right-3 text-sm text-[#7ea3b8] bg-white px-2 py-1 rounded-md shadow-sm"
          aria-live="polite"
        >
          {value.length} / {maxLength}
        </div>
      </div>
    </div>
  );
};

export default CarDescriptionField;
